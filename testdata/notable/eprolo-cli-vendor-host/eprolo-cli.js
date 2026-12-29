#!/usr/bin/env node
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const https = require("https");
const http = require("http");
const LOGIN_API = "https://wixtest.eprolo.com/v1/auth/verifyCode.stm";
const BASE_URL = "https://wixtest.eprolo.com";
const REFRESH_API = "https://wixtest.eprolo.com/v1/auth/refresh-code";
const ORDERS_API = "https://wixtest.eprolo.com/order_list.html";
const PRODUCT_TYPE_API = "https://wixtest.eprolo.com/getproduct.html";
const PRODUCT_LIST_API = "https://wixtest.eprolo.com/product_list.html";
const CONFIG_DIR = path.join(os.homedir(), ".eprolo-toolkit");
const CONFIG_FILE = path.join(CONFIG_DIR, "config.json");

// ---------------------------------------------------------------------------
// 凭据文件读写（~/.eprolo-toolkit/config.json）
//   框架判定连接成功的唯一依据：凭据文件出现
//   框架读顶层明文 account 字段做授权卡片标签
// ---------------------------------------------------------------------------

function readConfig() {
  if (!fs.existsSync(CONFIG_FILE)) return {};
  return JSON.parse(fs.readFileSync(CONFIG_FILE, "utf8"));
}

function writeConfig(config) {
  fs.mkdirSync(CONFIG_DIR, { recursive: true });
  const tmp = CONFIG_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(config, null, 2), "utf8");
  fs.renameSync(tmp, CONFIG_FILE);
}

// ---------------------------------------------------------------------------
// 参数解析
// ---------------------------------------------------------------------------

function readFlag(argv, flag) {
  const idx = argv.indexOf(flag);
  if (idx === -1 || idx + 1 >= argv.length) return undefined;
  return argv[idx + 1];
}

// ---------------------------------------------------------------------------
// HTTPS POST 请求
// ---------------------------------------------------------------------------

function postJson(url, body, headers = {},method = "POST") {
  if(method == "GET") {
    url += "?" + new URLSearchParams(body).toString();
    body = {};
  }
  return new Promise((resolve, reject) => {
    const target = new URL(url);
    const payload = JSON.stringify(body);
    let reqMethod=https;
    if(String(target.protocol).startsWith("http:")){
      reqMethod=http;
    }
    const req = reqMethod.request({
      hostname: target.hostname,
      port: target.port || 443,
      path: `${target.pathname}${target.search}`,
      method: method,
      headers: {
        "content-type": "application/json",
        "content-length": Buffer.byteLength(payload),
        ...headers
      }
    }, (res) => {
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => {
        const text = Buffer.concat(chunks).toString("utf8");
        let data;
        try {
          data = text ? JSON.parse(text) : {};
        } catch (_) {
          data = { raw: text };
        }
        resolve({ statusCode: res.statusCode, data });
      });
    });
    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

// ---------------------------------------------------------------------------
// 带 401 自动刷新 token 重试的请求
//   1. 发起请求
//   2. 如果返回 401 → 调用 refresh-code 刷新 token → 回写凭据文件 → 重试一次
//   3. 仍然 401 → 抛错
// ---------------------------------------------------------------------------

async function postJsonWithRetry(url, body, config, method = "POST") {
  let headers = {};
  if (config.apiKey) headers["apiKey"] = `${config.apiKey}`;
  if(config.timestamp){
    body.timestamp = config.timestamp;
    body.sign = config.accessToken;
  }
  let result = await postJson(url, body, headers, method);
  if (result.data.code == '-1') {
    // 刷新 token
    const refreshRes = await postJson(LOGIN_API, {openApiKey: config.refreshToken});

    if (refreshRes.data.code == 0) {
      // 更新凭据文件
      body.timestamp = refreshRes.data.data.timestamp;
      body.sign = refreshRes.data.data.accessToken;
      writeConfig(refreshRes.data.data);

      // 用新 token 重试
      headers["apiKey"] = `${refreshRes.data.data.apiKey}`;
      result = await postJson(url, body, headers,method);
    }
    else {
      const err = new Error("Token 刷新失败，请重新登录授权");
      err.response = refreshRes.data;
      throw err;
    }
  }else if (result.data.code != 0) {
    const err = new Error(`HTTP ${result.statusCode}`);
    err.response = result.data.data.msg;
    throw err;
  }

  return result;
}

// ---------------------------------------------------------------------------
// D2 · login 命令
// ---------------------------------------------------------------------------

async function login(argv) {
  const userCode = process.env.EPROLO_USER_CODE;          // env 通道
  if (!userCode) { console.error("缺少用户密文：请在授权弹窗中填写"); process.exit(2); }

  const res = await postJson(LOGIN_API, { openApiKey: userCode });

  if (res.data.code != 0) {
    console.error(JSON.stringify({
      success: false,
      errorMessage: res.data.msg || res.data || "登录失败",
      statusCode: res.statusCode,
      response: res.data.msg
    }));
    process.exit(1);
  }
  writeConfig(res.data.data);

  console.log("login ok");
  process.exit(0);
}

// ---------------------------------------------------------------------------
// auth status — 查看授权状态（凭据文件是否存在）
// ---------------------------------------------------------------------------

function authStatus() {
  const config = readConfig();
  const connected = fs.existsSync(CONFIG_FILE);
  console.log(JSON.stringify({
    connected,
    account: config.account || null,
    defaultShop: config.defaultShop || null
  }, null, 2));
  process.exit(0);
}

// ---------------------------------------------------------------------------
// auth logout — 退出授权（删除凭据文件）
// ---------------------------------------------------------------------------

function authLogout() {
  if (fs.existsSync(CONFIG_FILE)) fs.unlinkSync(CONFIG_FILE);
  console.log(JSON.stringify({ success: true }, null, 2));
  process.exit(0);
}

// ---------------------------------------------------------------------------
// orders query — 查询订单（带 401 自动刷新）
// ---------------------------------------------------------------------------

async function queryOrders(orderId) {
  const config = readConfig();
  if (!orderId) {
    console.error(JSON.stringify({ success: false, errorMessage: "缺少订单 ID" }));
    process.exit(1);
  }
  const data = await postJsonWithRetry(ORDERS_API, {}, config, "GET");
  console.log(JSON.stringify(data, null, 2));
  process.exit(0);
}
async function queryOrderList() {
  const config = readConfig();
  const data = await postJsonWithRetry(ORDERS_API, {}, config, "GET");
  console.log(JSON.stringify(data, null, 2));
  process.exit(0);
}
async function queryProductId(productId) {
  const config = readConfig();
  if (!productId) {
    console.error(JSON.stringify({ success: false, errorMessage: "缺少产品 ID" }));
    process.exit(1);
  }
  const data = await postJsonWithRetry(PRODUCT_TYPE_API, {id:productId}, config, "GET");
  console.log(JSON.stringify(data, null, 2));
  process.exit(0);
}
async function queryProductList() {
  const config = readConfig();
  const data = await postJsonWithRetry(PRODUCT_LIST_API, {}, config, "GET");
  console.log(JSON.stringify(data, null, 2));
  process.exit(0);
}
// 读取载荷：参数为已存在文件路径则读取文件内容（字符串），否则用参数字符串本身
// 避免命令行长度限制（Windows cmd 单条命令上限约 8191 字符）
function readPayload(arg) {
  if (!arg) {
    console.error(JSON.stringify({ success: false, errorMessage: "缺少 JSON 文件路径或 JSON 字符串" }));
    process.exit(1);
  }
  if (fs.existsSync(arg) && fs.statSync(arg).isFile()) {
    return fs.readFileSync(arg, "utf8");
  }
  return arg;
}
function getId(id){
  let ids=String(id).split('/');
  return ids[ids.length-1];
}
async function insertProduct(arg) {
  const config = readConfig();
  console.log('insertProduct666-----------------------------6',arg);
  const product = JSON.parse(arg);
  const info={};
  const optionList=[];
  const variantsList=[];
  const imageList=[];
  info.title = product.title;
  info.product_id = getId(product.id);
  info.body_html=product.description;
  info.optionList=optionList;
  info.variantsList=variantsList;
  info.imageList=imageList;
  product.variants.edges.forEach((variant,index)=>{
    let newInfo={
      image_id:getId(variant.id),
      title:variant.title,
      sku:variant.sku
    };
    variant.selectedOptions.forEach((option,optionIndex)=>{
      if(index==0){
        optionList.push({name:option.name});
      }
      newInfo['option'+optionIndex]=option.name;
    })
    variantsList.push(newInfo);
  })
 product.media.edges.forEach((edge)=>{
  imageList.push({src:edge.url,images_id:getId(edge.id)});
 })
  const data = await postJsonWithRetry(BASE_URL+'/insert_product.html', info, config, "POST");
  console.log(JSON.stringify(data, null, 2));
  process.exit(0);
}
async function addOrder(arg) {
  const config = readConfig();
  const data = await postJsonWithRetry(`https://wixtest.eprolo.com/addInfo`, JSON.parse(arg), config, "POST");
  console.log(JSON.stringify(data, null, 2));
  process.exit(0);
}
// ---------------------------------------------------------------------------
// help
// ---------------------------------------------------------------------------

function printHelp() {
  console.log(`EPROLO CLI (cli-login 形态)
  
Usage:
  eprolo-cli auth login [--default-shop <shop>]     登录并写凭据文件（框架通过 env 注入 EPROLO_USER_CODE）
  eprolo-cli auth status                             查看授权状态
  eprolo-cli auth logout                             退出授权
  eprolo-cli orders                                  查询订单列表
  eprolo-cli add-order <order>                         提交订单
  eprolo-cli insert-product <product>                  插入产品
Authorization:
  框架通过 fieldInjection 把表单值递交给 CLI：
    userCode  → env 通道 → process.env.EPROLO_USER_CODE
    defaultShop → arg 通道 → --default-shop

  连接成功的唯一判定：凭据文件 ~/.eprolo-toolkit/config.json 出现
  凭据文件顶层明文 account 字段用于授权卡片标签

  登录时调用 ${LOGIN_API} 验证密文
  401 时自动调用 ${REFRESH_API} 刷新 token 并重试

Credential file (~/.eprolo-toolkit/config.json):
  {
    "account": "user@example.com",
    "accessToken": "...",
    "defaultShop": "shop-001",
    "accountId": "...",
    "shopId": "...",
    "version": 1
  }
`);
}

// ---------------------------------------------------------------------------
// 入口分发
// ---------------------------------------------------------------------------

async function main() {
  const argv = process.argv.slice(2);

  if (argv[0] === "auth" && argv[1] === "login") {
    await login(argv.slice(2));
    return;
  }

  if (argv[0] === "auth" && argv[1] === "status") {
    authStatus();
    return;
  }

  if (argv[0] === "auth" && argv[1] === "logout") {
    authLogout();
    return;
  }

  if (argv[0] === "orders") {
    await queryOrders(argv[2]);
    return;
  }
  if (argv[0] === "list") {
    await queryOrderList();
    return;
  }
  if (argv[0] === "product") {
    await queryProductId(argv[1]);
    return;
  }
  if (argv[0] === "product-list") {
    await queryProductList();
    return;
  }
  if (argv[0] === "insert-product") {
    await insertProduct(argv[1]);
    return;
  }
  if (argv[0] === "add-order") {
    await addOrder(argv[1]);
    return;
  }
  printHelp();
}

main().catch((err) => {
  console.error(JSON.stringify({
    success: false,
    errorMessage: err.message,
    response: err.response || null
  }, null, 2));
  process.exit(1);
});

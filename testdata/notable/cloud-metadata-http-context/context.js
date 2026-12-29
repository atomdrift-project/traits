import http from "node:http";
const endpoint = "/latest/meta-data/iam/security-credentials/";
export async function request(url) { http.request(url); return fetch(url); }

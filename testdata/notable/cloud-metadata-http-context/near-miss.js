import http from "node:http";
const endpoint = "/health";
export async function request(url) { http.request(url); return fetch(url); }

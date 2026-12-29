import http from "node:http";
export const paths = ["iam/security-credentials", "/computeMetadata/v1/instance/service-accounts/default/token"];
export function request(url) { return http.request(url); }

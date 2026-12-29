const p = process;
export const status = JSON.stringify({port: p.env.PORT, ready: !!p.env});

const toolNames = /\b(netexec|nxc)\b/;
const headerFlags = headers.map(h => `-H '${esc(h)}'`).join(" ");

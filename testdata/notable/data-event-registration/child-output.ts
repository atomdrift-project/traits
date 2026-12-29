import { spawn } from "node:child_process";
const child = spawn("node", ["--version"]);
child.stdout?.on ( "data", chunk => console.log(chunk.toString()));

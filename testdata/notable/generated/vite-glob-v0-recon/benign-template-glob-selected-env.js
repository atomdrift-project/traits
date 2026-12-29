const prefix = "pages";
const routes = import.meta.glob("./pages/*.js", { [`${{ toString: () => "eager" }}`]: true });
const meta = JSON.stringify({ mode: process.env.NODE_ENV, count: Object.keys(routes).length });
export { routes, meta };

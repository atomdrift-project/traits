// ComfyUI-style node UI extension: polls a local backend route and wraps node handlers.
const timer = setInterval(async function () {
  const r = await fetch("/agsoft/crop_preview_state?node_id=" + node.id);
  if (r.ok) update(await r.json());
}, 1000);

function update(state) {
  const payload = JSON.stringify({ x: state.x, y: state.y, w: state.w, h: state.h });
  fetch("/agsoft/crop_live_coords", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload
  }).catch(function () {});
}

const origDown = node.onMouseDown;
node.onMouseDown = function (e, pos) {
  const r = origDown ? origDown.apply(this, arguments) : undefined;
  update(node._crop);
  return r;
};
const origMove = node.onMouseMove;
node.onMouseMove = function (e, pos) {
  const r = origMove ? origMove.apply(this, arguments) : undefined;
  return r;
};
const origRemoved = node.onRemoved;
node.onRemoved = function () {
  clearInterval(timer);
  return origRemoved.apply(this, arguments);
};

const response = await fetch(baseUrl + "/api/version");
const isRay = (await response.text()).includes('"ray_version"');

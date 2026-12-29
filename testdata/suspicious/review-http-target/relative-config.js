export async function config() {
    return fetch('/litellm_config.yaml');
}

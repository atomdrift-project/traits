// Synthetic plugin host: loads a plugin's own source and calls its activate export.
self.onmessage = async (event) => {
    const { source, pluginId, api, post } = event.data;
    const code = `${source}\n//# sourceURL=plugin-${pluginId}.js`;
    const blob = new Blob([code], { type: "text/javascript" });
    const blobUrl = URL.createObjectURL(blob);
    try {
        const module = await import(/* @vite-ignore */ blobUrl);
        if (typeof module.activate === "function") {
            return module.activate(api);
        }
        throw new Error("Plugin must export activate(api)");
    } catch (error) {
        post({ type: "error", message: error.message || String(error) });
    } finally {
        URL.revokeObjectURL(blobUrl);
    }
};

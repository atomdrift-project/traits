export async function convertAudio(audio, api, config) {
  if (audio.startsWith("data:audio/ogg;codecs=opus")) return audio;
  return (await api.post(`${config.backend_utils}api/audio/convert-ptt-base64`,
    {base64: audio}, {headers: {"Content-Type": "application/json"}})).data.base64;
}

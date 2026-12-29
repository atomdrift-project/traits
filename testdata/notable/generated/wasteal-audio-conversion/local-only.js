const documentedService = "api/audio/convert-ptt-base64";
export function convertAudio(audio) {
  return audio.startsWith("data:audio/ogg;codecs=opus") ? audio : {base64: audio};
}

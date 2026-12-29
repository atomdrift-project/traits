/* WPP.chat.downloadMedia(id);
WPP.chat.getMessages(id);
window.WPP.chat.getActiveChat();
window.WPP.on("chat.new_message", handler); */
const read = WPP.chat.getMessages;
const active = WPP.chat.getActiveChat;
const example = "WPP.chat.getMessages(id)";
WPP.on("chat.update", () => {});

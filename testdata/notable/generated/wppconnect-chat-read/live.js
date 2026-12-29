const id = "chat-id";
WPP.chat.downloadMedia(id);
WPP.chat.getMessages(id, {count: 100});
window.WPP.chat.getActiveChat();
window.WPP.on("chat.new_message", () => {});

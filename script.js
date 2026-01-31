function sendMessage() {
  let input = document.getElementById("userInput");
  let message = input.value.trim();

  if (message === "") return;

  addMessage(message, "user-message");
  input.value = "";

  setTimeout(() => {
    botReply(message);
  }, 500);
}

function addMessage(text, className) {
  let chatBox = document.getElementById("chatBox");
  let messageDiv = document.createElement("div");
  messageDiv.className = className;
  messageDiv.innerText = text;
  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function botReply(userText) {
  let reply = "Sorry, I don't understand.";

  userText = userText.toLowerCase();

  if (userText.includes("hello") || userText.includes("hi")) {
    reply = "Hello! 😊";
  } else if (userText.includes("how are you")) {
    reply = "I'm just code, but I'm doing great!";
  } else if (userText.includes("bye")) {
    reply = "Goodbye! Have a nice day 👋";
  } else if (userText.includes("help")) {
    reply = "I can answer simple questions!";
  }

  addMessage(reply, "bot-message");
}

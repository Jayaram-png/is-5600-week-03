// public/chat.js
const ws = new WebSocket(`ws://${window.location.host}`);

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");

ws.onmessage = (event) => {
  const msg = document.createElement("div");
  msg.textContent = event.data;
  messages.appendChild(msg);
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (input.value) {
    ws.send(input.value);
    input.value = "";
  }
});

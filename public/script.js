// 1️⃣ Select DOM elements
const form = document.getElementById("messageForm");
const input = document.getElementById("messageInput");
const messageList = document.getElementById("messages");

// 2️⃣ Function to fetch messages from backend
async function loadMessages() {
  try {
    const res = await fetch("/api/messages"); // GET request
    const messages = await res.json();

    // Clear current list
    messageList.innerHTML = "";

    // Display each message
    messages.forEach(msg => {
      const li = document.createElement("li");
      li.textContent = msg.text;
      messageList.appendChild(li);
    });

  } catch (err) {
    console.error("Failed to load messages:", err);
  }
}

// 3️⃣ Function to send a new message
async function sendMessage(messageText) {
  try {
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text: messageText })
    });

    const messages = await res.json();

    // Refresh the message list after sending
    messageList.innerHTML = "";
    messages.forEach(msg => {
      const li = document.createElement("li");
      li.textContent = msg.text;
      messageList.appendChild(li);
    });

  } catch (err) {
    console.error("Failed to send message:", err);
  }
}

// 4️⃣ Handle form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text) {
    sendMessage(text);   // Send message to backend
    input.value = "";    // Clear input
  }
});

// 5️⃣ Load messages every 1 second for real-time effect
setInterval(loadMessages, 1000);
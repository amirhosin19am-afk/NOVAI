const app = document.getElementById("app");

app.innerHTML = `
  <div class="logo">NOVAI</div>
  <h1>سلام! من NOVAI هستم</h1>
  <p>دستیار هوش مصنوعی شما</p>

  <div class="chat-box" id="chatBox">
    <div class="message bot">
      سلام! چطور می‌تونم کمکت کنم؟
    </div>
  </div>

  <form id="chatForm">
    <input
      id="userInput"
      type="text"
      placeholder="پیامت رو بنویس..."
      autocomplete="off"
      required
    >
    <button type="submit">ارسال</button>
  </form>

  <p class="note">نسخه نمایشی NOVAI</p>
`;

const style = document.createElement("style");
style.textContent = `
.logo {
  color: #65d8ff;
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 25px;
}
.chat-box {
  background: #0b1020;
  border: 1px solid #293653;
  border-radius: 15px;
  padding: 15px;
  height: 300px;
  overflow-y: auto;
  margin: 25px 0;
  text-align: right;
}
.message {
  padding: 12px;
  border-radius: 12px;
  margin: 10px 0;
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.bot {
  background: #202d49;
}
.user {
  background: #075985;
  margin-right: 25px;
}
#chatForm {
  display: flex;
  gap: 8px;
}
#userInput {
  flex: 1;
  min-width: 0;
  padding: 14px;
  border: 1px solid #405273;
  border-radius: 12px;
  background: #0b1020;
  color: white;
  font-size: 16px;
}
#chatForm button {
  min-width: 75px;
  border: 0;
  border-radius: 12px;
  background: #168bd0;
  color: white;
  font-size: 16px;
  padding: 12px;
  cursor: pointer;
}
.note {
  margin-top: 20px;
  color: #8292ad;
  font-size: 13px;
}
`;
document.head.appendChild(style);

const form = document.getElementById("chatForm");
const input = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  setTimeout(() => {
    addMessage(
      "پیامت دریافت شد! برای پاسخ هوشمند واقعی باید سرویس هوش مصنوعی به NOVAI وصل شود.",
      "bot"
    );
  }, 500);
});

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = "message " + type;
  message.textContent = text;
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

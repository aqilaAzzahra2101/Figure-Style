let isLoading = false;
let currentTab = "casual";
const chatHistory = [];

document.addEventListener("DOMContentLoaded", () => {
  renderStylingCards("casual");
});

function scrollToAI() {
  document.getElementById("ai-finder").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.getElementById("ai-input").focus(), 600);
}


function openModal(type) {
  const data = BODY_TYPE_DATA[type];
  if (!data) return;

  const content = document.getElementById("modal-content");
  content.innerHTML = `
    <div class="modal-eyebrow">Panduan Tipe Tubuh</div>
    <h2>${data.name}</h2>
    <p class="modal-tagline">${data.tagline}</p>
    <p style="font-size:0.9rem;color:var(--text-light);margin-bottom:24px;line-height:1.7">${data.desc}</p>

    <div class="modal-section" style="background:var(--accent-light);padding:16px;border-radius:var(--radius-md);margin-bottom:24px">
      <p style="font-size:0.88rem;color:var(--accent);font-weight:500">✦ ${data.highlight}</p>
    </div>

    <div class="modal-section">
      <h4>✔ Pakai Ini</h4>
      <ul>
        ${data.doWear.map(i => `<li>${i}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-section">
      <h4>✕ Hindari</h4>
      <div class="modal-tags modal-avoid">
        ${data.avoid.map(i => `<span class="modal-tag">${i}</span>`).join("")}
      </div>
    </div>

    <div class="modal-section">
      <h4> Tips Warna & Pattern</h4>
      <div class="modal-tags">
        ${data.colors.map(i => `<span class="modal-tag">${i}</span>`).join("")}
      </div>
    </div>

    <div class="modal-section">
      <h4> Inspirasi Outfit per Acara</h4>
      <ul>
        ${data.occasions.map(i => `<li>${i}</li>`).join("")}
      </ul>
    </div>

    <button class="btn-primary" style="width:100%;margin-top:12px;justify-content:center"
      onclick="closeModal();scrollToAI();insertChip('Aku bertubuh ${data.name.toLowerCase()}, ')">
      Tanya AI tentang ${data.name} →
    </button>
  `;

  document.getElementById("modal-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});


function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  event.currentTarget.classList.add("active");
  renderStylingCards(tab);
}

function renderStylingCards(tab) {
  const cards = STYLING_DATA[tab] || [];
  const container = document.getElementById("styling-cards");

  container.innerHTML = cards.map(card => `
    <div class="style-card">
      <div class="sc-type">${card.type}</div>
      <h4>${card.name}</h4>
      <p>${card.desc}</p>
      <div class="sc-items">
        ${card.items.map(i => `<span class="sc-tag">${i}</span>`).join("")}
      </div>
    </div>
  `).join("");
}


function insertChip(text) {
  const input = document.getElementById("ai-input");
  input.value = text;
  input.focus();
  input.selectionStart = input.selectionEnd = text.length;
}


function handleEnter(event) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
}

function addMessage(role, content) {
  const box = document.getElementById("ai-chat-box");
  const div = document.createElement("div");
  div.className = `chat-message ${role}`;

  const avatar = role === "assistant"
    ? `<span class="chat-avatar"></span>`
    : `<span class="chat-avatar"></span>`;

  div.innerHTML = `
    ${avatar}
    <div class="chat-bubble">${content}</div>
  `;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return div;
}

function addTypingIndicator() {
  const box = document.getElementById("ai-chat-box");
  const div = document.createElement("div");
  div.className = "chat-message assistant";
  div.id = "typing-indicator";
  div.innerHTML = `
    <span class="chat-avatar">✦</span>
    <div class="chat-bubble">
      <div class="typing-dots">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function removeTypingIndicator() {
  const el = document.getElementById("typing-indicator");
  if (el) el.remove();
}

function formatAIResponse(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/\n\n/g, "</p><p>")
    .replace(/\n- /g, "</p><ul><li>")
    .replace(/\n(\d+)\. /g, "</li><li>")
    .replace(/^/, "<p>")
    .replace(/$/, "</p>")
    .replace(/<\/p><ul><li>/g, "<ul><li>")
    .replace(/<\/li>(?!<li>|<\/ul>)/g, "</li></ul><p>");
}


async function sendMessage() {
  if (isLoading) return;

  const input = document.getElementById("ai-input");
  const sendBtn = document.getElementById("send-btn");
  const userText = input.value.trim();
  if (!userText) return;

  input.value = "";
  isLoading = true;
  sendBtn.disabled = true;
  sendBtn.innerHTML = `<span id="send-icon" style="font-size:0.8rem">...</span>`;

  addMessage("user", userText);

  chatHistory.push({ role: "user", content: userText });

  addTypingIndicator();

  try {
    const systemPrompt = `Kamu adalah FigureStyle AI, asisten fashion personal yang ramah dan berpengetahuan luas tentang fashion Indonesia. 
    
Spesialisasimu adalah membantu perempuan menemukan pakaian yang paling cocok berdasarkan tipe tubuh mereka.

Tipe tubuh yang kamu pahami:
- Hourglass: bahu & pinggul seimbang, pinggang ramping
- Pear/Triangle: pinggul lebih lebar dari bahu
- Apple/Round: tubuh lebih penuh di tengah
- Rectangle/Straight: bahu, pinggang, pinggul hampir sama
- Inverted Triangle: bahu lebih lebar dari pinggul

Ketika merekomendasikan outfit:
1. Sebutkan tipe tubuh yang terdeteksi dari deskripsi user
2. Rekomendasikan 3-5 outfit lengkap yang spesifik (atas, bawah, alas kaki, aksesori)
3. Jelaskan KENAPA outfit itu cocok untuk tipe tubuhnya
4. Sebutkan warna/pattern yang disarankan
5. Berikan 1 outfit yang harus dihindari beserta alasannya
6. Gunakan bahasa Indonesia yang hangat dan encouraging
7. Sertakan emoji yang relevan untuk membuat respons lebih engaging

Format respons dengan terstruktur tapi tetap conversational. Jangan terlalu panjang — fokus pada rekomendasi yang actionable.`;

    const messagesToSend = [
      { role: "system", content: systemPrompt },
      ...chatHistory
    ];

    const response = await fetch("http://127.0.0.1:5000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: messagesToSend,
      }),
    });

    const data = await response.json();

    removeTypingIndicator();

    if (data.error) {
      throw new Error(data.error || "API Error");
    }

    const aiText = data.content;

    chatHistory.push({ role: "assistant", content: aiText });

    addMessage("assistant", formatAIResponse(aiText));

  } catch (err) {
    removeTypingIndicator();
    console.error("AI Error:", err);

    addMessage("assistant", `
      <strong>Ups, ada gangguan koneksi!</strong><br/><br/>
      Sepertinya ada masalah saat menghubungi AI. Coba lagi dalam beberapa saat ya. <br/><br/>
      <em style="font-size:0.8rem;opacity:0.7">Error: ${err.message}</em>
    `);
  } finally {
    isLoading = false;
    sendBtn.disabled = false;
    sendBtn.innerHTML = `<span id="send-icon">→</span>`;
    input.focus();
  }
}
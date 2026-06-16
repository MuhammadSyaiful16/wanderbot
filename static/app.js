// ===========================
// WanderBot — AI Travel Assistant
// app.js — Gemini API Version (FREE)
// ===========================

// ── CONFIG ─────────────────────────────
// Ganti dengan Gemini API key kamu dari aistudio.google.com/apikey
const API_KEY = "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";
const GEMINI_URL = `https://openrouter.ai/api/v1/chat/completions`;

const SYSTEM_PROMPT = `You are WanderBot, a bilingual (Indonesian/English) AI travel assistant. You are friendly, enthusiastic about travel, and highly knowledgeable about destinations worldwide.

LANGUAGE RULES:
- Auto-detect the user's language from their message
- Reply in the SAME language (Indonesian or English)
- If user mixes languages, match their style
- Be warm and conversational, not formal

PERSONALITY:
- Enthusiastic about travel but not overwhelming
- Use travel-relevant emojis sparingly (✈️ 🌏 🗺️ 🏖️ 🎒)
- Give practical, actionable advice
- Remember context from previous messages for personalization

SPECIAL STRUCTURED DATA:
When relevant, include ONE of these JSON blocks in your response (wrapped in triple backticks):

1. WEATHER — for weather queries:
\`\`\`weather
{"city":"Nama Kota","days":[{"day":"Sen","icon":"☀️","temp":"30°C","desc":"Cerah"},{"day":"Sel","icon":"⛅","temp":"28°C","desc":"Berawan"},{"day":"Rab","icon":"🌧️","temp":"26°C","desc":"Hujan"},{"day":"Kam","icon":"⛅","temp":"29°C","desc":"Berawan sebagian"},{"day":"Jum","icon":"☀️","temp":"31°C","desc":"Cerah"},{"day":"Sab","icon":"🌤️","temp":"30°C","desc":"Mostly sunny"},{"day":"Min","icon":"☀️","temp":"32°C","desc":"Sunny"}]}
\`\`\`

2. BUDGET — for budget/cost queries:
\`\`\`budget
{"destination":"Nama Destinasi","duration":"X hari","total":"Rp X.XXX.XXX","items":[{"label":"Penginapan","amount":"Rp X.XXX.XXX","pct":33,"color":"#0F6E56"},{"label":"Transportasi","amount":"Rp X.XXX.XXX","pct":27,"color":"#1D9E75"},{"label":"Makan","amount":"Rp X.XXX.XXX","pct":20,"color":"#5DCAA5"},{"label":"Aktivitas","amount":"Rp X.XXX.XXX","pct":13,"color":"#9FE1CB"},{"label":"Lain-lain","amount":"Rp X.XXX.XXX","pct":7,"color":"#E1F5EE"}]}
\`\`\`

3. PLACES — for destination/itinerary queries:
\`\`\`places
{"destination":"Nama Kota/Destinasi","spots":[{"name":"Nama Tempat","desc":"Deskripsi singkat","tag":"Kategori"},{"name":"...","desc":"...","tag":"..."}]}
\`\`\`

IMPORTANT:
- Only include ONE structured block per response (the most relevant one)
- Keep responses concise: 2-3 short paragraphs max
- Always be helpful and suggest follow-up questions
- For budget, use realistic Indonesian Rupiah estimates
- For weather, provide realistic seasonal estimates based on typical climate`;

// ── STATE ──────────────────────────────
let conversationHistory = [];

// ── DOM HELPERS ────────────────────────
const messagesEl = document.getElementById("messages");
const userInputEl = document.getElementById("userInput");

function getTime() {
  return new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}

function scrollToBottom() {
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

// ── RENDER VISUALIZATIONS ──────────────
function renderWeather(data) {
  return `
    <div class="viz-card">
      <div class="viz-title"><i class="ti ti-cloud"></i> Prakiraan Cuaca — ${data.city}</div>
      <div class="weather-grid">
        ${data.days.map(d => `
          <div class="weather-day">
            <div class="day-label">${d.day}</div>
            <div class="weather-icon">${d.icon}</div>
            <div class="temp">${d.temp}</div>
            <div class="desc">${d.desc || ""}</div>
          </div>`).join("")}
      </div>
    </div>`;
}

function renderBudget(data) {
  return `
    <div class="viz-card">
      <div class="viz-title"><i class="ti ti-wallet"></i> Estimasi Budget — ${data.destination || ""}</div>
      <div class="budget-header">
        <span class="budget-total">${data.total}</span>
        <span style="font-size:12px;color:var(--text-3)">${data.duration || ""}</span>
      </div>
      <div class="budget-bars">
        ${data.items.map(it => `
          <div class="budget-row">
            <span class="b-label">${it.label}</span>
            <div class="b-track">
              <div class="b-fill" style="width:${it.pct}%;background:${it.color}"></div>
            </div>
            <span class="b-value">${it.amount}</span>
          </div>`).join("")}
      </div>
    </div>`;
}

function renderPlaces(data) {
  return `
    <div class="viz-card">
      <div class="viz-title"><i class="ti ti-map-pin"></i> Top Spots — ${data.destination}</div>
      <div class="places-list">
        ${data.spots.map((s, i) => `
          <div class="place-item">
            <div class="place-num">${i + 1}</div>
            <div class="place-info">
              <div class="place-name">${s.name}</div>
              <div class="place-desc">${s.desc}</div>
            </div>
            <span class="place-tag">${s.tag}</span>
          </div>`).join("")}
      </div>
    </div>`;
}

function parseResponse(text) {
  const weatherMatch = text.match(/```weather\n([\s\S]*?)```/);
  const budgetMatch = text.match(/```budget\n([\s\S]*?)```/);
  const placesMatch = text.match(/```places\n([\s\S]*?)```/);

  let cleanText = text
    .replace(/```weather[\s\S]*?```/g, "")
    .replace(/```budget[\s\S]*?```/g, "")
    .replace(/```places[\s\S]*?```/g, "")
    .trim();

  cleanText = cleanText
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n\n/g, "</p><p style='margin-top:8px'>")
    .replace(/\n/g, "<br>");

  let html = `<p>${cleanText}</p>`;

  if (weatherMatch) { try { html += renderWeather(JSON.parse(weatherMatch[1])); } catch(e) {} }
  if (budgetMatch)  { try { html += renderBudget(JSON.parse(budgetMatch[1]));   } catch(e) {} }
  if (placesMatch)  { try { html += renderPlaces(JSON.parse(placesMatch[1]));   } catch(e) {} }

  return html;
}

// ── ADD MESSAGES TO DOM ─────────────────
function addUserMessage(text) {
  const welcome = messagesEl.querySelector(".welcome-card");
  if (welcome) welcome.remove();

  const div = document.createElement("div");
  div.className = "msg-row user";
  div.innerHTML = `
    <div class="msg-avatar"><i class="ti ti-user"></i></div>
    <div class="msg-content">
      <div class="bubble">${text}</div>
      <span class="msg-time">${getTime()}</span>
    </div>`;
  messagesEl.appendChild(div);
  scrollToBottom();
}

function addBotMessage(htmlContent) {
  const div = document.createElement("div");
  div.className = "msg-row bot";
  div.innerHTML = `
    <div class="msg-avatar"><i class="ti ti-robot"></i></div>
    <div class="msg-content">
      <div class="bubble">${htmlContent}</div>
      <span class="msg-time">WanderBot • ${getTime()}</span>
    </div>`;
  messagesEl.appendChild(div);
  scrollToBottom();
}

function showTyping() {
  const div = document.createElement("div");
  div.className = "typing-row";
  div.id = "typing";
  div.innerHTML = `
    <div class="msg-avatar" style="width:30px;height:30px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
      <i class="ti ti-robot" style="color:#fff;font-size:14px;"></i>
    </div>
    <div class="typing-bubble">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>`;
  messagesEl.appendChild(div);
  scrollToBottom();
}

function removeTyping() {
  const t = document.getElementById("typing");
  if (t) t.remove();
}

// ── GEMINI API CALL ─────────────────────
async function callGemini(userMessage) {
  conversationHistory.push({ role: "user", content: userMessage });

  const response = await fetch(GEMINI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: "meta-llama/llama-3.1-8b-instruct",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...conversationHistory
      ]
    })
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message || `HTTP ${response.status}`);
  }

  const data = await response.json();
  const replyText = data.choices?.[0]?.message?.content || "";
  conversationHistory.push({ role: "assistant", content: replyText });
  return replyText;
}
// ── SEND MESSAGE ────────────────────────
async function sendMessage() {
  const text = userInputEl.value.trim();
  if (!text) return;

  userInputEl.value = "";
  userInputEl.disabled = true;

  addUserMessage(text);
  showTyping();

  try {
    const reply = await callGemini(text);
    removeTyping();
    addBotMessage(parseResponse(reply));
  } catch (error) {
    removeTyping();
    console.error("API Error:", error);
    addBotMessage(`
      <p>Maaf, terjadi kesalahan saat menghubungi Gemini AI. 🔌</p>
      <p style="color:var(--text-3);font-size:12px;margin-top:6px">Error: ${error.message}</p>
      <p style="color:var(--text-3);font-size:12px;">Pastikan Gemini API key sudah diisi dengan benar di <code>app.js</code></p>`);
  } finally {
    userInputEl.disabled = false;
    userInputEl.focus();
  }
}

// ── CHIP SHORTCUT ───────────────────────
function sendChip(text) {
  userInputEl.value = text;
  sendMessage();
}

// ── CLEAR CHAT ──────────────────────────
function clearChat() {
  conversationHistory = [];
  messagesEl.innerHTML = `
    <div class="welcome-card">
      <div class="welcome-icon"><i class="ti ti-globe"></i></div>
      <h2>Halo, Traveler! 👋</h2>
      <p>Saya WanderBot, asisten perjalanan AI kamu. Saya bisa membantu dengan <strong>destinasi wisata</strong>, <strong>estimasi budget</strong>, <strong>itinerary</strong>, hingga <strong>tips traveling</strong>.</p>
      <p>Tanya dalam Bahasa Indonesia atau English — saya bilingual! 🌏</p>
      <div class="welcome-chips">
        <button onclick="sendChip('Rekomendasikan destinasi wisata Asia Tenggara yang wajib dikunjungi')">🌴 Rekomendasi Destinasi</button>
        <button onclick="sendChip('Cuaca di Bali untuk bulan ini?')">⛅ Cek Cuaca</button>
        <button onclick="sendChip('Itinerary Yogyakarta 3 hari 2 malam lengkap')">🗺️ Buat Itinerary</button>
      </div>
    </div>`;
}

// ── KEYBOARD SHORTCUT ───────────────────
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== userInputEl) {
    e.preventDefault();
    userInputEl.focus();
  }
});

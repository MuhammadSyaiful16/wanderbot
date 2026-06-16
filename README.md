# ✈️ WanderBot — AI Travel Assistant

> Final Project | LLM-Based Tools and Gemini API Integration for Data Scientists | Hacktiv8

WanderBot adalah chatbot AI berbasis Claude (Anthropic) yang berfungsi sebagai **asisten perjalanan** bilingual (Indonesia + English). Chatbot ini membantu pengguna dengan rekomendasi destinasi, estimasi budget, itinerary, dan informasi cuaca perjalanan.

---

## 🌟 Features

| Fitur | Deskripsi |
|-------|-----------|
| 🌏 **Bilingual** | Auto-detect bahasa pengguna (Indonesia / English) |
| 💬 **Chat Memory** | Ingat konteks percakapan untuk rekomendasi personal |
| 🌤️ **Weather Viz** | Visualisasi prakiraan cuaca 7 hari destinasi |
| 💰 **Budget Chart** | Bar chart estimasi budget perjalanan (akomodasi, transport, dll) |
| 📍 **Places List** | Daftar top tempat wisata dengan kategori |
| ⚡ **Quick Chips** | Shortcut pertanyaan populer di sidebar |
| 🗂️ **Topic Nav** | Navigasi topik: Destinasi, Cuaca, Budget, Itinerary, Tips |

---

## 🤖 Use Case

**Target User:** Traveler Indonesia yang ingin merencanakan perjalanan

**Contoh Interaksi:**
- `"Rekomendasikan destinasi honeymoon di Asia Tenggara"`
- `"Cuaca di Bali minggu ini bagaimana?"`
- `"Budget backpacking Eropa 14 hari berapa ya?"`
- `"Buatin itinerary Tokyo 5 hari dong"`
- `"Tips solo travel untuk pertama kali"`

---

## 🧩 Tech Stack

- **AI Model:** Claude claude-sonnet-4-6 (Anthropic)
- **Frontend:** Vanilla HTML + CSS + JavaScript
- **Icons:** Tabler Icons (webfont)
- **API:** Anthropic Messages API (claude-sonnet-4-6)
- **No framework dependencies** — pure web stack

---

## 📂 Project Structure

```
wanderbot/
├── index.html          # Main HTML entry point
├── static/
│   ├── style.css       # Full stylesheet with dark mode
│   └── app.js          # Application logic + API integration
└── README.md
```

---

## ⚙️ Configuration

### Parameter AI

| Parameter | Value | Deskripsi |
|-----------|-------|-----------|
| `model` | `claude-sonnet-4-6` | Model Claude terbaru |
| `max_tokens` | `1000` | Panjang respons maksimum |
| `temperature` | default | Keseimbangan kreatif/faktual |
| `system` | Travel expert prompt | Persona & instruksi bot |

### System Prompt Design

WanderBot dikonfigurasi dengan system prompt yang:
1. **Role:** Expert travel assistant bilingual
2. **Language detection:** Auto-match bahasa pengguna
3. **Structured output:** JSON blocks untuk weather/budget/places
4. **Conversation memory:** Full history dikirim tiap request
5. **Tone:** Friendly, enthusiastic, practical

---

## 🚀 Setup & Running

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Anthropic API Key ([daftar di console.anthropic.com](https://console.anthropic.com))

### Langkah-langkah

1. **Clone repository:**
   ```bash
   git clone https://github.com/USERNAME/wanderbot.git
   cd wanderbot
   ```

2. **Set API Key:**
   
   Buka `static/app.js` dan ganti baris berikut:
   ```javascript
   const API_KEY = "YOUR_ANTHROPIC_API_KEY";
   ```
   dengan API key kamu.

3. **Jalankan aplikasi:**
   
   **Opsi A — Python simple server (recommended):**
   ```bash
   python3 -m http.server 8080
   ```
   Buka browser ke `http://localhost:8080`

   **Opsi B — VS Code Live Server:**
   Install extension Live Server, lalu klik "Go Live"

   **Opsi C — Node.js:**
   ```bash
   npx serve .
   ```

> ⚠️ **Catatan Keamanan:** Untuk production, jangan expose API key di frontend. Gunakan backend proxy (Node.js/Python/Flask) untuk menyembunyikan API key.

---

## 💡 Creative Parameters

### Gaya Bahasa
- **Bilingual adaptive:** Auto-switch Indonesia ↔ English
- **Tone:** Casual-friendly, bukan formal kaku
- **Emoji:** Digunakan dengan bijak, hanya yang relevan travel

### Fitur Chat Memory
```javascript
let conversationHistory = [];
// Setiap pesan ditambahkan ke history
conversationHistory.push({ role: "user", content: userMessage });
// Seluruh history dikirim ke API untuk konteks
messages: conversationHistory
```

### Data Visualization
Bot menghasilkan structured JSON yang dirender menjadi visual:

```
Weather query → JSON weather block → 7-day grid visualization
Budget query  → JSON budget block  → Bar chart breakdown
Places query  → JSON places block  → Numbered spots list
```

---

## 📸 Screenshots

*(Lihat folder `/screenshots` dalam repository)*

---

## 📝 Deliverables

- ✅ AI Chatbot dengan use case Travel Assistant
- ✅ Bilingual (Indonesia + English)
- ✅ Chat Memory (context-aware conversation)
- ✅ Data Visualization (weather, budget, places)
- ✅ LLM Integration (Anthropic Claude API)
- ✅ Creative UI dengan sidebar navigasi

---

## 👤 Author

**[Nama Kamu]**  
Hacktiv8 Data Scientist Bootcamp  
Final Project — LLM-Based Tools & API Integration

---

## 📄 License

MIT License — Free to use for educational purposes.

// ==========================================
// BAGIAN YANG BISA KAMU EDIT SENDIRI
// ==========================================
const CONFIG = {
  partnerName: "Sayang", // Nama atau panggilan pasanganmu
  senderName: "Untuk kamu, selalu.", // Penutup tanda tangan di bawah
  afterClickText:
    "Makasih udah mau baca sampai akhir... Aku siap terima konsekuensinya dan aku bakal nungguin kamu kapan pun kamu siap ngobrol. ❤️",
  delayBetweenBubbles: 1300, // Jeda antar bubble chat (ms)
};

// 8 KOTAK LONG TEXT PERMINTAAN MAAF (Ganti halaman 1 - 8)
const LONG_TEXT_PAGES = [
  {
    heading: "1. Maaf atas semua perlakuan aku",
    text: "Sayang, aku minta maaf banget atas semua perlakuan aku selama ini. Aku sadar banget nggak sedikit hal yang aku lakuin bikin kamu sakit hati, kecewa, dan ngerasa nggak diperlakuin dengan baik. Nggak ada satu pun alasan yang bikin perlakuan itu jadi bener.",
  },
  {
    heading: "2. Maaf atas diri aku yang kayak bajingan",
    text: "Aku minta maaf atas diri aku yang sering kelihatan kayak bajingan. Aku benci banget pas nyadar sikap aku nyakitin orang yang justru paling tulus sayang dan sabar sama aku. Aku malu sama diri sendiri setiap ingat hal-hal yang udah bikin kamu nangis atau ngerasa diremehin.",
  },
  {
    heading: "3. Aku sayang banget sama kamu",
    text: "Aku sayang banget sama kamu. Sumpah, rasa sayang aku ke kamu itu nyata dan nggak pernah setengah-setengah. Walaupun kelakuan aku sering berantakan dan bikin kamu ragu, sayang aku ke kamu tetap ada dan bener-bener tulus.",
  },
  {
    heading: "4. Maaf karena sering ngediemin kamu",
    text: "Aku minta maaf karena aku sering banget ngediemin kamu. Pas ada masalah atau aku lagi ngerasa nggak enak, aku malah milih diem dan nutup diri, padahal aku tahu sikap diam aku itu nyiksa kamu dan bikin kamu bingung harus ngapain.",
  },
  {
    heading: "5. Maaf atas sifat yang bikin kamu capek & lelah",
    text: "Aku juga minta maaf banget sama sifat aku yang bikin kamu capek dan lelah sama aku. Aku tahu ngadepin aku nggak gampang, dan aku ngerasa bersalah banget kalau selama ini aku malah jadi beban pikiran dan sumber lelah buat kamu.",
  },
  {
    heading: "6. Soal pencarian TikTok teman cewek karena PUBG",
    text: "Aku juga mau jujur dan minta maaf soal aku nyari akun teman cewek aku di pencarian TikTok karena postingan PUBG-nya. Aku ngaku itu salah dan bikin nggak nyaman. Sumpah nggak ada maksud mau macem-macem atau nyari perhatian ke orang lain, tapi tetap aja hal kayak gitu bikin rasa percaya kamu keusik dan bikin kamu kecewa.",
  },
  {
    heading: "7. Aku siap konsekuensinya & janji nggak mengulangi",
    text: "Aku minta maaf sama semuanya. Aku salah, dan aku siap nerima konsekuensinya atas apa yang udah aku lakuin. Aku janji nggak akan mengulangi hal-hal yang bikin kamu sakit dan capek lagi. Kadang aku ngerasa aku emang kayak bajingan yang nggak punya otak, tapi aku mau bener-bener berubah.",
  },
  {
    heading: "8. Maafin bajingan ini & please jangan tinggalin aku",
    text: "Maafin bajingan ini ya... Aku nyesel banget sama semua yang udah terjadi dan nggak mau bikin kamu terus-terusan makan hati. Tapi please... jangan tinggalin aku. Kalau kamu butuh waktu buat nenangin diri, aku siap nerima dan nungguin, asal tolong jangan pergi selamanya ya...",
  },
];

// 1 LONG TEXT UTUH (Ditampilkan saat swap ke tab "1 Long Text Utuh")
// Setiap string di dalam array ini akan jadi 1 paragraf
const SINGLE_LONG_TEXT = [
  "Sayang... aku minta maaf banget atas semua perlakuan aku selama ini. Aku sadar sikap aku dan kata-kata aku udah sering bikin kamu sakit hati, kecewa, dan ngerasa nggak dihargai. Nggak ada pembenaran apa pun buat semua perlakuan yang udah nyakitin kamu.",
  "Aku minta maaf atas diri aku yang sering kelihatan kayak bajingan. Aku benci banget setiap nyadar kalau orang yang paling tulus sayang dan paling sabar sama aku justru sering aku bikin sedih dan makan hati.",
  "Aku sayang banget sama kamu. Sumpah, sayang aku ke kamu nggak pernah main-main. Tapi entah kenapa, aku sering banget ngediemin kamu pas ada masalah, padahal aku tahu sikap diam aku itu bikin suasana makin berat dan bikin kamu bingung sendiri.",
  "Ditambah lagi sifat-sifat aku yang bikin kamu capek dan lelah sama aku. Aku tahu ngadepin aku nggak mudah, dan aku ngerasa bersalah banget karena sering bikin energi dan pikiran kamu habis cuma buat ngurusin sikap aku.",
  "Aku juga mau jujur dan minta maaf soal aku yang nyari di pencarian TikTok teman cewek aku karena postingan PUBG-nya. Aku ngaku itu salah dan bikin kamu nggak nyaman. Sumpah nggak ada maksud mau macem-macem, tapi aku sadar tindakan aku ceroboh dan bikin kamu sakit hati.",
  "Aku minta maaf sama semuanya. Aku salah, bener-bener salah. Kadang aku ngerasa aku emang kayak bajingan yang nggak punya otak—udah tahu bikin kamu terluka, tapi masih aja ngulangin kesalahan atau bersikap seenaknya.",
  "Aku siap nerima konsekuensinya atas semua kesalahan aku. Aku janji nggak akan mengulangi lagi. Maafin bajingan ini ya... Aku nyesel banget dan nggak mau kehilangan kamu, tapi please jangan tinggalin aku...",
];

// BUBBLE CHAT (bisa tambah, hapus, atau ubah teksnya)
const CHAT_MESSAGES = [
  {
    type: "sent",
    text: "Maaf atas semua perlakuan aku selama ini ya...",
  },
  {
    type: "sent",
    text: "Maaf atas diri aku yang sering kelihatan kayak bajingan dan nyakitin kamu.",
  },
  {
    type: "sent",
    text: "Aku sayang banget sama kamu, tapi aku sering banget ngediemin kamu.",
  },
  {
    type: "sent",
    text: "Maaf juga sama sifat aku yang bikin kamu capek dan lelah sama aku.",
  },
  {
    type: "sent",
    text: "Jujur, aku juga minta maaf soal nyari teman cewek aku di pencarian TikTok karena postingan PUBG-nya. Aku salah...",
  },
  {
    type: "sent",
    text: "Aku siap nerima konsekuensinya. Aku janji nggak akan mengulangi lagi.",
  },
  {
    type: "sent",
    text: "Maafin bajingan ini ya... Aku emang kayak bajingan yang nggak punya otak, tapi please jangan tinggalin aku.",
  },
  {
    type: "note",
    text: "Bisa swap ke '1 Long Text Utuh' atau geser kotak 1–8 di atas ya.",
  },
];

// ==========================================
// LOGIKA SWAP MODE, HALAMAN (1-8) & CHAT
// ==========================================
const tabBoxes = document.getElementById("tabBoxes");
const tabLongText = document.getElementById("tabLongText");
const panelBoxes = document.getElementById("panelBoxes");
const panelLongText = document.getElementById("panelLongText");
const quickBackToBoxes = document.getElementById("quickBackToBoxes");
const singleLongTextContainer = document.getElementById("singleLongTextContainer");

const pageBadge = document.getElementById("pageBadge");
const pageDots = document.getElementById("pageDots");
const longTextBox = document.getElementById("longTextBox");
const boxHeading = document.getElementById("boxHeading");
const boxParagraph = document.getElementById("boxParagraph");
const prevPageBtn = document.getElementById("prevPageBtn");
const nextPageBtn = document.getElementById("nextPageBtn");
const senderNameEl = document.getElementById("senderName");

let currentPageIndex = 0;
senderNameEl.textContent = CONFIG.senderName;

function setSwapMode(mode) {
  const isBoxes = mode === "boxes";
  tabBoxes.classList.toggle("active", isBoxes);
  tabLongText.classList.toggle("active", !isBoxes);
  tabBoxes.setAttribute("aria-selected", String(isBoxes));
  tabLongText.setAttribute("aria-selected", String(!isBoxes));

  panelBoxes.classList.toggle("active", isBoxes);
  panelLongText.classList.toggle("active", !isBoxes);
}

tabBoxes.addEventListener("click", () => setSwapMode("boxes"));
tabLongText.addEventListener("click", () => setSwapMode("longtext"));
quickBackToBoxes.addEventListener("click", () => setSwapMode("boxes"));

function renderSingleLongText() {
  singleLongTextContainer.innerHTML = "";
  SINGLE_LONG_TEXT.forEach((paragraphText) => {
    const p = document.createElement("p");
    p.textContent = paragraphText;
    singleLongTextContainer.appendChild(p);
  });
}

function renderDots() {
  pageDots.innerHTML = "";
  LONG_TEXT_PAGES.forEach((_, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `dot-btn ${idx === currentPageIndex ? "active" : ""}`;
    btn.textContent = String(idx + 1);
    btn.title = `Ke kotak ${idx + 1}`;
    btn.addEventListener("click", () => {
      currentPageIndex = idx;
      renderLongTextPage();
    });
    pageDots.appendChild(btn);
  });
}

function renderLongTextPage() {
  const total = LONG_TEXT_PAGES.length;
  const page = LONG_TEXT_PAGES[currentPageIndex] || { heading: "", text: "" };

  pageBadge.textContent = `Kotak ${currentPageIndex + 1} dari ${total}`;
  boxHeading.textContent = page.heading;
  boxParagraph.textContent = page.text;

  longTextBox.style.animation = "none";
  void longTextBox.offsetWidth;
  longTextBox.style.animation = "fadeBox 0.25s ease";

  prevPageBtn.disabled = currentPageIndex === 0;
  nextPageBtn.disabled = currentPageIndex >= total - 1;
  nextPageBtn.textContent =
    currentPageIndex === total - 1 ? "Halaman Terakhir" : "Selanjutnya →";

  renderDots();
}

prevPageBtn.addEventListener("click", () => {
  if (currentPageIndex > 0) {
    currentPageIndex -= 1;
    renderLongTextPage();
  }
});

nextPageBtn.addEventListener("click", () => {
  if (currentPageIndex < LONG_TEXT_PAGES.length - 1) {
    currentPageIndex += 1;
    renderLongTextPage();
  }
});

// Fitur swipe kiri/kanan di HP pada kotak 1-8
let touchStartX = 0;
let touchEndX = 0;

longTextBox.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true }
);

longTextBox.addEventListener(
  "touchend",
  (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diffX = touchEndX - touchStartX;
    if (Math.abs(diffX) > 45) {
      if (diffX < 0 && currentPageIndex < LONG_TEXT_PAGES.length - 1) {
        currentPageIndex += 1;
        renderLongTextPage();
      } else if (diffX > 0 && currentPageIndex > 0) {
        currentPageIndex -= 1;
        renderLongTextPage();
      }
    }
  },
  { passive: true }
);

// --- Bubble Chat ---
const chatBody = document.getElementById("chatBody");
const typingStatus = document.getElementById("typingStatus");
const partnerNameEl = document.getElementById("partnerName");
const replayBtn = document.getElementById("replayBtn");
const forgiveBtn = document.getElementById("forgiveBtn");
const responseNote = document.getElementById("responseNote");

let timeouts = [];
let currentChatIndex = 0;

partnerNameEl.textContent = CONFIG.partnerName;

function clearScheduledTimers() {
  timeouts.forEach((id) => clearTimeout(id));
  timeouts = [];
  removeTypingIndicator();
}

function removeTypingIndicator() {
  const existing = document.getElementById("typingIndicator");
  if (existing) existing.remove();
}

function showTypingIndicator() {
  removeTypingIndicator();
  typingStatus.textContent = "Sedang mengetik...";

  const indicator = document.createElement("div");
  indicator.id = "typingIndicator";
  indicator.className = "typing-bubble";
  indicator.textContent = "•••";
  chatBody.appendChild(indicator);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function appendBubble(message) {
  removeTypingIndicator();

  const bubble = document.createElement("div");
  bubble.className = `bubble ${message.type === "note" ? "note" : "sent"}`;
  bubble.textContent = message.text;

  chatBody.appendChild(bubble);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function playNextMessage() {
  if (currentChatIndex >= CHAT_MESSAGES.length) {
    removeTypingIndicator();
    typingStatus.textContent = "Selesai dikirim";
    return;
  }

  const msg = CHAT_MESSAGES[currentChatIndex];
  showTypingIndicator();

  const timerId = setTimeout(() => {
    appendBubble(msg);
    currentChatIndex += 1;
    playNextMessage();
  }, CONFIG.delayBetweenBubbles);

  timeouts.push(timerId);
}

function startChatSequence() {
  clearScheduledTimers();
  chatBody.innerHTML = "";
  currentChatIndex = 0;
  playNextMessage();
}

replayBtn.addEventListener("click", () => {
  responseNote.textContent = "";
  startChatSequence();
});

forgiveBtn.addEventListener("click", () => {
  responseNote.textContent = CONFIG.afterClickText;
});

// Jalankan saat halaman dibuka
renderSingleLongText();
renderLongTextPage();
startChatSequence();
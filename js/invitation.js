// ======================
// DATA
// ======================

const weddingData = {
  brideName: "Imonaxon",
  groomName: "Sardorbek",
  weddingDate: "2026-06-07T18:00:00",
  venue: "Nayman Plaza",

  receiver: {
    name: "Sardorbek",
    cardNumber: "8600 0000 0000 0000"
  },

  maps: {
    yandexLink: "https://yandex.uz/maps/-/CPdRVUKc",
    googleLink: "https://maps.app.goo.gl/sd9rYnf7xmAVuPpD6"
  },

  gallery: [
    "assets/imgs/main.png",
    "assets/imgs/main2.png",
    "assets/imgs/main3.png"
  ]
};

const weddingDate = new Date(weddingData.weddingDate);

const months = [
  "YANVAR",
  "FEVRAL",
  "MART",
  "APREL",
  "MAY",
  "IYUN",
  "IYUL",
  "AVGUST",
  "SENTABR",
  "OKTABR",
  "NOYABR",
  "DEKABR"
];

const monthsRu = [
  "ЯНВАРЬ",
  "ФЕВРАЛЬ",
  "МАРТ",
  "АПРЕЛЬ",
  "МАЙ",
  "ИЮНЬ",
  "ИЮЛЬ",
  "АВГУСТ",
  "СЕНТЯБРЬ",
  "ОКТЯБРЬ",
  "НОЯБРЬ",
  "ДЕКАБРЬ"
];


// ======================
// DOM ELEMENTS
// ======================

const elements = {
  groomName: document.getElementById("groomName"),
  brideName: document.getElementById("brideName"),
  venueLocation: document.getElementById("venueLocation"),

  receiverName: document.getElementById("receiver-name"),
  receiverCard: document.getElementById("receiver-card_num"),

  weddingTime: document.getElementById("wedding-time"),

  yandexBtn: document.getElementById("yandex_btn"),
  googleBtn: document.getElementById("google_btn"),

  rsvpBtn: document.getElementById("rsvp-btn"),

  calendarMonth: document.getElementById("calendar-month"),
  calendarGrid: document.getElementById("calendar-grid")
};


// ======================
// INITIAL DATA RENDER
// ======================

function renderWeddingInfo() {
  elements.groomName.textContent = weddingData.groomName;
  elements.brideName.textContent = weddingData.brideName;

  const lang = window.currentLanguage || "uz";
  const venueLocSuffix = window.translations[lang].venueLocation;
  elements.venueLocation.textContent =
    `${weddingData.venue} ${venueLocSuffix}`;

  elements.receiverName.textContent =
    weddingData.receiver.name;

  elements.receiverCard.textContent =
    weddingData.receiver.cardNumber;

  elements.yandexBtn.href =
    weddingData.maps.yandexLink;

  elements.googleBtn.href =
    weddingData.maps.googleLink;

  const hours = String(
    weddingDate.getHours()
  ).padStart(2, "0");

  const minutes = String(
    weddingDate.getMinutes()
  ).padStart(2, "0");

  const timeLabel = window.translations[lang].weddingTime;
  elements.weddingTime.textContent =
    `${timeLabel}: ${hours}:${minutes}`;
}


// ======================
// CALENDAR
// ======================

function renderCalendar() {
  const month = weddingDate.getMonth();
  const year = weddingDate.getFullYear();
  const weddingDay = weddingDate.getDate();

  const lang = window.currentLanguage || "uz";
  const currentMonths = lang === "ru" ? monthsRu : months;

  elements.calendarMonth.textContent =
    `${currentMonths[month]} ${year}`;

  const firstDay =
    new Date(year, month, 1).getDay();

  const daysInMonth =
    new Date(year, month + 1, 0).getDate();

  const startDay =
    firstDay === 0 ? 6 : firstDay - 1;

  elements.calendarGrid.innerHTML = "";

  for (let i = 0; i < startDay; i++) {
    elements.calendarGrid.innerHTML +=
      `<div class="empty"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    elements.calendarGrid.innerHTML +=
      day === weddingDay
        ? `
        <div class="day wedding-day">
          <div class="heart">
            <i class="bi bi-heart-fill"></i>
            <span>${day}</span>
          </div>
        </div>
      `
        : `<div class="day">${day}</div>`;
  }
}


// ======================
// COPY CARD NUMBER
// ======================

function initializeCopyButton() {
  elements.rsvpBtn.addEventListener(
    "click",
    async () => {
      try {
        await navigator.clipboard.writeText(
          weddingData.receiver.cardNumber
        );

        const lang = window.currentLanguage || "uz";
        const successText = window.translations[lang].rsvpBtnSuccess;

        elements.rsvpBtn.textContent = successText;

        setTimeout(() => {
          const originalText = window.translations[window.currentLanguage || "uz"].rsvpBtn;
          elements.rsvpBtn.textContent = originalText;
        }, 2000);

      } catch (error) {
        console.error(error);
      }
    }
  );
}


// ======================
// COUNTDOWN
// ======================

function updateCountdown() {
  const now = Date.now();
  const distance =
    weddingDate.getTime() - now;

  if (distance <= 0) {
    ["days", "hours", "minutes", "seconds"]
      .forEach(id => {
        document.getElementById(id)
          .textContent = "00";
      });

    return;
  }

  const days =
    Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours =
    Math.floor(
      (distance % (1000 * 60 * 60 * 24))
      / (1000 * 60 * 60)
    );

  const minutes =
    Math.floor(
      (distance % (1000 * 60 * 60))
      / (1000 * 60)
    );

  const seconds =
    Math.floor(
      (distance % (1000 * 60))
      / 1000
    );

  document.getElementById("days")
    .textContent = String(days).padStart(2, "0");

  document.getElementById("hours")
    .textContent = String(hours).padStart(2, "0");

  document.getElementById("minutes")
    .textContent = String(minutes).padStart(2, "0");

  document.getElementById("seconds")
    .textContent = String(seconds).padStart(2, "0");
}


// ======================
// APP INIT
// ======================

function init() {
  renderWeddingInfo();
  renderCalendar();
  initializeCopyButton();

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

init();


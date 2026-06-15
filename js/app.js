
const lockBtn = document.getElementById("lockBtn");
const openingPage = document.getElementById("opening-page");
const mainContent = document.getElementById("main-content");
const musicController = document.getElementById("musicController");
const languageSwitcher = document.getElementById("languageSwitcher");


const musicOnIcon =
document.getElementById("musicOnIcon");

const musicOffIcon =
document.getElementById("musicOffIcon");
let isPlaying = false;
mainContent.style.display = "none";
lockBtn.addEventListener("click", () => {

  // hide intro
  openingPage.classList.add("hide-opening");

  // show main content
  mainContent.style.display = "block";

  setTimeout(() => {
      mainContent.classList.add("show");
  }, 10);

  // activate navbar theme
  document.body.classList.add(
      "invitation-opened"
  );


  // allow scrolling
  document.body.style.overflow = "auto";

    // autoplay music
    audio.volume = 0.02;

    audio.play();

    isPlaying = true;

    // UPDATE ICONS
    musicOnIcon.style.display = "block";

    musicOffIcon.style.display = "none";

    musicController.classList.add("playing");

});

window.translations = {
  uz: {
    openingTitle: "SIZGA TAKLIFNOMA <br> KELDI",
    openingSubtitle: "Qulfchani bosib, taklifnomani oching",
    groomBrideAnd: "va",
    scrollDown: "Pastga suring",
    heroHeading: "Aziz va qadrdon insonimiz!",
    heroSubtitle1: "Hayotimizdagi eng baxtli kunlardan biri - nikoh to'yimizni siz bilan birga nishonlashni niyat qildik.",
    heroSubtitle2: "Sizni ushbu kechamizga samimiy taklif etamiz.",
    heroSub: "Quvonchli kunimizda aziz mehmonimiz bo'lishingizni intizorlik bilan kutamiz.",
    venueHeading: "To'y manzili",
    venueLocation: "tantanalar saroyi",
    weddingTime: "Vaqti",
    venueAddress: "Manzil: Zomin tumani, Zaamin ko'chasi 7/2.",
    rsvpHeading: "To'yona",
    rsvpSubtitle: "Agar istasangiz, to'yonani kuyov kartasiga yuborishingiz mumkin.",
    receiverNameLabel: "Qabul qiluvchi",
    receiverCardLabel: "Karta raqami",
    rsvpBtnSuptitle: "Quyidagi tugma orqali karta raqamini tezda nusxalashingiz mumkin.",
    rsvpBtn: "Raqamni Nusxalash",
    rsvpBtnSuccess: "NUSXALANDI ✓",
    countdownHeading: "Har lahzani sanayapmiz",
    countdownDays: "KUN",
    countdownHours: "SOAT",
    countdownMinutes: "DAQIQA",
    countdownSeconds: "SONIYA",
    wdDu: "DU",
    wdSe: "SE",
    wdChor: "CHOR",
    wdPay: "PAY",
    wdJu: "JU",
    wdSha: "SHA",
    wdYa: "YA"
  },
  ru: {
    openingTitle: "ВАМ ПРИШЛО <br> ПРИГЛАШЕНИЕ",
    openingSubtitle: "Нажмите на замочек, чтобы открыть приглашение",
    groomBrideAnd: "и",
    scrollDown: "Листайте вниз",
    heroHeading: "Дорогие наши близкие и друзья!",
    heroSubtitle1: "Один из самых счастливых дней в нашей жизни — день нашей свадьбы, мы решили отпраздновать вместе с вами.",
    heroSubtitle2: "Искренне приглашаем вас на наше торжество.",
    heroSub: "С нетерпением ждем вас в качестве дорогого гостя в наш радостный день.",
    venueHeading: "Место проведения",
    venueLocation: "зал торжеств",
    weddingTime: "Время",
    venueAddress: "Адрес: Зааминский район, улица Заамин 7/2.",
    rsvpHeading: "Свадебный подарок",
    rsvpSubtitle: "При желании вы можете отправить подарок на карту жениха.",
    receiverNameLabel: "Получатель",
    receiverCardLabel: "Номер карты",
    rsvpBtnSuptitle: "С помощью кнопки ниже вы можете быстро скопировать номер карты.",
    rsvpBtn: "Скопировать номер",
    rsvpBtnSuccess: "СКОПИРОВАНО ✓",
    countdownHeading: "Мы считаем каждый миг",
    countdownDays: "ДНИ",
    countdownHours: "ЧАСЫ",
    countdownMinutes: "МИНУТЫ",
    countdownSeconds: "СЕКУНДЫ",
    wdDu: "ПН",
    wdSe: "ВТ",
    wdChor: "СР",
    wdPay: "ЧТ",
    wdJu: "ПТ",
    wdSha: "СБ",
    wdYa: "ВС"
  }
};

window.currentLanguage = "uz";

function select(btn, lang) {
    document.querySelectorAll(".language-switcher button").forEach(b => {
        b.classList.remove("active");
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add('active');
    btn.classList.add('is-active');
    btn.setAttribute("aria-pressed", "true");
    setLanguage(lang);
}

function setLanguage(lang) {
    window.currentLanguage = lang;
    
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (window.translations[lang] && window.translations[lang][key]) {
            const translation = window.translations[lang][key];
            if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
                element.placeholder = translation;
            } else if (key === "openingTitle" || key === "openingSubtitle" || key === "heroSubtitle1" || key === "heroSubtitle2" || key === "heroSub" || key === "rsvpSubtitle" || key === "rsvpBtnSuptitle") {
                element.innerHTML = translation;
            } else {
                element.textContent = translation;
            }
        }
    });

    if (typeof renderWeddingInfo === "function") {
        renderWeddingInfo();
    }
    if (typeof renderCalendar === "function") {
        renderCalendar();
    }
}

// Translate initially when page is loaded
document.addEventListener("DOMContentLoaded", () => {
    setLanguage(window.currentLanguage);
});


function toggleMusic(){

  if(isPlaying){

      // PAUSE
      audio.pause();

      isPlaying = false;

      // SHOW OFF ICON
      musicOffIcon.style.display = "block";

      // HIDE ON ICON
      musicOnIcon.style.display = "none";

      musicController.classList.remove("playing");

  }else{

      // PLAY
      audio.play();

      isPlaying = true;

      // SHOW ON ICON
      musicOnIcon.style.display = "block";

      // HIDE OFF ICON
      musicOffIcon.style.display = "none";

      musicController.classList.add("playing");

  }

}





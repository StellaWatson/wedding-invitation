const lockBtn = document.getElementById("lockBtn");
const openingPage = document.getElementById("opening-page");
const mainContent = document.getElementById("main-content");
const musicController = document.getElementById("musicController");
const languageSwitcher = document.getElementById("languageSwitcher");
// const musicBtn = document.getElementById('music-btn');
let isPlaying = false;
mainContent.style.display = "none";
lockBtn.addEventListener("click", () => {
    musicController.classList.add("activeHeader");
    languageSwitcher.classList.add("activeHeader")

    // hide opening page
    openingPage.classList.add("hide-opening");

    // show main content
    mainContent.style.display = "block";
    setTimeout(() => {
        mainContent.classList.add("show");
    }, 10);

    // change navbar colors
    document.body.classList.add("invitation-opened");

    // allow scrolling
    document.body.style.overflow = "auto";

    audio.volume = 0.04;
    audio.play();
    isPlaying = true;
    musicBtn.classList.add('playing');
    musicBtn.textContent = '🎵';
})

// const languages=document.querySelectorAll(".language")

// languages.addEventListener("click", ()=>{
//     languages.forEach(language=>{
//         if(language.textContent==="UZ" && language.textContent!=="RU"){
//             language.style.backgroundColor="red"
//         }
//     })
// })

function select(btn) {
    document.querySelectorAll(".language-switcher button").forEach(b => {
        b.classList.remove("active");
        b.classList.remove("is-active");
    });
    btn.classList.add('active');
    btn.classList.add('is-active');
}


function toggleMusic() {
    if (isPlaying) {
      audio.pause();
      isPlaying = false;
      musicBtn.classList.remove('playing');
      musicBtn.textContent = '🔇';
    } else {
      audio.play();
      isPlaying = true;
      musicBtn.classList.add('playing');
      musicBtn.textContent = '🎵';
    }
  }



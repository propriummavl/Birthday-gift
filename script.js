console.log("Script berhasil dimuat");
const envelope = document.querySelector(".envelope");
const letter = document.getElementById("main-letter");
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let isOpened = false;

// Membuka amplop
function openEnvelope() {

    if (isOpened) return;

    isOpened = true;

    envelope.classList.add("open");

    // Memutar musik
    if (music) {

        music.volume = 0;

        music.play().catch(() => {});

        let volume = 0;

        const fade = setInterval(() => {

            volume += 0.02;

            if (volume >= 0.25) {

                volume = 0.25;

                clearInterval(fade);

            }

            music.volume = volume;

        }, 120);

    }

    // Scroll ke surat utama
    setTimeout(() => {

        if (letter) {

            const offset = 50;

            window.scrollTo({

                top: letter.offsetTop - offset,

                behavior: "smooth"

            });

            setTimeout(() => {

                letter.classList.add("show");

                const items = document.querySelectorAll(".fade-item");

                items.forEach((item, index) => {

                    setTimeout(() => {

                        item.classList.add("show");

                    }, index * 500);

                });

            }, 900);

        }

    }, 1800);

}

// Fungsi memperbarui ikon tombol
function updateMusicButton() {

    if (!musicBtn || !music) return;

    musicBtn.textContent = music.paused ? "🔇" : "♫";

}
console.log("Masuk ke bagian tombol");
// Tombol musik
if (musicBtn && music) {

    updateMusicButton();

    musicBtn.addEventListener("click", async () => {

        if (music.paused) {

            await music.play().catch(() => {});

        } else {

            music.pause();

        }

        updateMusicButton();

    });

}

// Pause saat tab tidak aktif
document.addEventListener("visibilitychange", () => {

    if (!music) return;

    if (document.hidden) {

    music.pause();

    updateMusicButton();

}

});

// Stop saat halaman ditutup
window.addEventListener("beforeunload", () => {

    if (!music) return;

    music.pause();
    
    music.currentTime = 0;
    
    updateMusicButton();

});
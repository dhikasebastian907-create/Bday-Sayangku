// ==========================
// 💙 HAPPY BIRTHDAY INDAH
// ==========================


// ==========================
// ELEMENT
// ==========================

const startBtn =
    document.getElementById("startBtn");

const loadingScreen =
    document.getElementById("loadingScreen");

const mainContent =
    document.getElementById("mainContent");

const music =
    document.getElementById("music");

const blowBtn =
    document.getElementById("blowBtn");

const flame =
    document.querySelector(".flame");

const wishText =
    document.getElementById("wishText");

const fireworks =
    document.getElementById("fireworks");

const memoryShow =
    document.getElementById("memoryShow");

const memoryImage =
    document.getElementById("memoryImage");

const memoryCaption =
    document.getElementById("memoryCaption");

const memoryCounter =
    document.getElementById("memoryCounter");


// ==========================
// 📸 27 FOTO
// ==========================

const photos = [
    "Memory/foto1.jpg",
    "Memory/foto2.jpg",
    "Memory/foto3.jpg",
    "Memory/foto4.jpg",
    "Memory/foto5.jpg",
    "Memory/foto6.jpg",
    "Memory/foto7.jpg",
    "Memory/foto8.jpg",
    "Memory/foto9.jpg",
    "Memory/foto10.jpg",
    "Memory/foto11.jpg",
    "Memory/foto12.jpg",
    "Memory/foto13.jpg",
    "Memory/foto14.jpg",
    "Memory/foto15.jpg",
    "Memory/foto16.jpg",
    "Memory/foto17.jpg",
    "Memory/foto18.jpg",
    "Memory/foto19.jpg",
    "Memory/foto20.jpg",
    "Memory/foto21.jpg",
    "Memory/foto22.jpg",
    "Memory/foto23.jpg",
    "Memory/foto24.jpg",
    "Memory/foto25.jpg",
    "Memory/foto26.jpg",
    "Memory/foto27.jpg"
];


// ==========================
// 💬 CAPTION
// ==========================

const memoryCaptions = [

    "Awal dari banyak cerita kita 💙",

    "Salah satu kenangan yang tidak akan aku lupakan ❤️",

    "Terima kasih sudah selalu ada 💕",

    "Bersamamu semuanya terasa lebih indah ✨",

    "Semoga kita punya lebih banyak cerita lagi 💙",

    "Aku selalu senang melihat senyummu ❤️",

    "Kenangan kecil yang berarti besar 💕",

    "Tetaplah menjadi Indah yang aku kenal 💙",

    "Semoga kebahagiaan selalu menyertaimu ✨",

    "I Love You 3000 💙"

];


// ==========================
// 🎁 BUKA KEJUTAN
// ==========================

startBtn.addEventListener("click", () => {

    loadingScreen.style.display =
        "none";

    mainContent.style.display =
        "block";


    // 🎵 MUSIK

    music.play().catch(() => {});


    // Mulai dari atas

    window.scrollTo({
        top:0,
        behavior:"instant"
    });


    // Auto scroll

    setTimeout(() => {

        startAutoScroll();

    },1000);

});


// ==========================
// ⬇️ AUTO SCROLL
// ==========================

let autoScrolling = false;

let scrollAnimation = null;

let stopAutoScroll = false;


function startAutoScroll(){

    if(stopAutoScroll) return;

    autoScrolling = true;


    function scrollStep(){

        if(!autoScrolling) return;


        window.scrollBy(
            0,
            0.65
        );


        if(
            window.innerHeight +
            window.scrollY
            >=
            document.documentElement
            .scrollHeight - 5
        ){

            autoScrolling = false;

            return;

        }


        scrollAnimation =
            requestAnimationFrame(
                scrollStep
            );

    }


    scrollAnimation =
        requestAnimationFrame(
            scrollStep
        );

}


// Berhentikan auto scroll

function stopScrolling(){

    autoScrolling = false;

    stopAutoScroll = true;


    if(scrollAnimation){

        cancelAnimationFrame(
            scrollAnimation
        );

    }

}


// ==========================
// 🎂 TIUP LILIN
// ==========================

let candleBlown = false;


blowBtn.addEventListener(
    "click",
    () => {

        // Jangan bisa ditekan dua kali

        if(candleBlown) return;

        candleBlown = true;


        // 🛑 STOP AUTO SCROLL

        stopScrolling();


        // 🔥 Matikan api

        flame.classList.add(
            "off"
        );


        // Hilangkan tombol

        blowBtn.style.display =
            "none";


        // ✨ Harapan

        setTimeout(() => {

            wishText.classList.add(
                "show"
            );

        },500);


        // 🎆 Kembang api

        setTimeout(() => {

            startFireworks();

        },700);


        // 📸 Kenangan

        setTimeout(() => {

            startMemoryShow();

        },3500);

    }
);


// ==========================
// 🎆 FIREWORKS
// ==========================

function startFireworks(){

    fireworks.style.display =
        "block";


    const emojis = [

        "🎆",
        "❤️",
        "💙",
        "💕",
        "💖",
        "💗",
        "✨"

    ];


    let count = 0;


    const interval =
        setInterval(() => {


            const effect =
                document.createElement(
                    "div"
                );


            effect.className =
                "firework";


            effect.innerHTML =
                emojis[
                    Math.floor(
                        Math.random() *
                        emojis.length
                    )
                ];


            effect.style.left =
                (
                    Math.random() *
                    90 + 5
                ) + "%";


            effect.style.top =
                (
                    Math.random() *
                    70 + 5
                ) + "%";


            effect.style.fontSize =
                (
                    25 +
                    Math.random() *
                    35
                ) + "px";


            fireworks.appendChild(
                effect
            );


            setTimeout(() => {

                effect.remove();

            },1500);


            count++;


            if(count >= 25){

                clearInterval(
                    interval
                );


                setTimeout(() => {

                    fireworks.style.display =
                        "none";

                },1800);

            }


        },180);

}


// ==========================
// 📸 MEMORY SHOW
// 27 FOTO - URUT & SMOOTH
// ==========================

let memoryStarted = false;

function startMemoryShow(){

    // Jangan sampai slideshow dimulai 2 kali
    if(memoryStarted) return;

    memoryStarted = true;

    memoryShow.style.display = "flex";


    // ==========================
    // SCROLL KE MEMORY
    // ==========================

    setTimeout(() => {

        memoryShow.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 300);


    let photoIndex = 0;


    // ==========================
    // TAMPILKAN FOTO
    // ==========================

    function showPhoto(){

        const photo =
            photos[photoIndex];


        console.log(
            "Menampilkan:",
            photo
        );


        // ==========================
        // PRELOAD
        // ==========================

        const preload =
            new Image();


        preload.onload = function(){

            console.log(
                "Berhasil dimuat:",
                photo
            );


            // Fade keluar
            memoryImage.style.opacity = "0";

            memoryImage.style.transform =
                "scale(.98)";


            setTimeout(() => {

                // GANTI FOTO
                memoryImage.src = photo;


                // Caption
                memoryCaption.style.opacity = "0";

                memoryCaption.style.transform =
                    "translateY(8px)";


                setTimeout(() => {

                    memoryCaption.innerHTML =
                        memoryCaptions[photoIndex] ||
                        "Kenangan kita ❤️";


                    if(memoryCounter){

                        memoryCounter.innerHTML =
                            (photoIndex + 1) +
                            " / " +
                            photos.length;

                    }


                    memoryCaption.style.opacity =
                        "0.9";

                    memoryCaption.style.transform =
                        "translateY(0)";


                    // Foto masuk
                    memoryImage.style.opacity =
                        "1";

                    memoryImage.style.transform =
                        "scale(1)";


                }, 100);


            }, 700);


            // ==========================
            // FOTO BERIKUTNYA
            // ==========================

            setTimeout(() => {

                photoIndex++;


                if(photoIndex < photos.length){

                    showPhoto();

                }else{

// ==========================
// 💌 SELESAI KENANGAN
// AUTO SCROLL KE UNTUK INDAH
// ==========================

setTimeout(() => {

    memoryCaption.innerHTML =
        "💙 Terima kasih untuk semua kenangan indah kita 💙";

    if(memoryCounter){

        memoryCounter.innerHTML =
            photos.length +
            " / " +
            photos.length +
            " ❤️";

    }


    // Tunggu sebentar agar
    // ucapan terakhir terlihat

    setTimeout(() => {

        const letterSection =
            document.querySelector(".letter");


        if(letterSection){

            letterSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
            setTimeout(() => {

    startLetterAnimation();

}, 1200);

        }

    }, 2500);


}, 4000);

                }

            }, 4700);

        };


        // ==========================
        // JIKA FOTO GAGAL
        // ==========================

        preload.onerror = function(){

            console.error(
                "❌ FOTO GAGAL DIMUAT:",
                photo
            );


            memoryCaption.innerHTML =
                "⚠️ Tidak bisa memuat " +
                photo;


            // JANGAN LOMPAT KE FOTO BERIKUTNYA
            // Coba lagi setelah 2 detik

            setTimeout(() => {

                showPhoto();

            }, 2000);

        };


        preload.src = photo;

    }


    // ==========================
    // MULAI DARI FOTO 1
    // ==========================

    showPhoto();

}
// ==========================
// 💌 SURAT + AUTO SCROLL
// ==========================

function startLetterAnimation(){

    const letterLines =
        document.querySelectorAll(".letter-line");

    let index = 0;


    function showNextLine(){

        // Semua teks sudah selesai
        if(index >= letterLines.length){

            // Beri waktu untuk membaca
            // kalimat terakhir

            setTimeout(() => {

                showEnding();

            }, 5000);

            return;
        }


        const line =
            letterLines[index];


        // Tampilkan teks
        line.classList.add("show");


        // Tunggu sedikit,
        // kemudian scroll ke teks

        setTimeout(() => {

            line.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });


        }, 400);


        // Tunggu sampai teks selesai dibaca
        // baru lanjut ke paragraf berikutnya

        setTimeout(() => {

            index++;

            showNextLine();

        }, 3000);

    }


    // Mulai dari paragraf pertama
    showNextLine();

}
// ==========================
// 💙 ENDING WEBSITE
// ==========================

function showEnding(){

    const ending =
        document.getElementById("ending");

    if(!ending) return;


    // Scroll ke ending

    ending.scrollIntoView({
        behavior:"smooth",
        block:"start"
    });


    // Munculkan perlahan

    setTimeout(() => {

        ending.classList.add("show");

    },1200);

}
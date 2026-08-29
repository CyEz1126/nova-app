/* =================================
   PAGE NAVIGATION
================================= */

const navItems = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");


navItems.forEach(item => {

    item.addEventListener("click", () => {

        const targetPage = item.dataset.page;


        // Hapus active dari semua nav

        navItems.forEach(nav => {
            nav.classList.remove("active");
        });


        // Tambahkan active ke tombol yang dipilih

        item.classList.add("active");


        // Sembunyikan semua halaman

        pages.forEach(page => {
            page.classList.remove("active");
        });


        // Tampilkan halaman yang dipilih

        document
            .getElementById(targetPage)
            .classList.add("active");


        // Kembali ke atas

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});


/* =================================
   DARK MODE
================================= */

const themeBtn =
    document.getElementById("themeBtn");


themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");


    if (
        document.body.classList.contains("dark")
    ) {

        themeBtn.textContent = "☀️";

    } else {

        themeBtn.textContent = "🌙";

    }

});


/* =================================
   FAVORITE SYSTEM
================================= */

const favoriteButtons =
    document.querySelectorAll(".favorite");

const favoriteList =
    document.getElementById("favoriteList");


let favorites = [];


favoriteButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        const card =
            button.closest(".card");

        const title =
            card.querySelector("h3").textContent;

        const image =
            card.querySelector("img").src;


        button.classList.toggle("active");


        if (button.classList.contains("active")) {

            button.textContent = "♥";

            favorites.push({
                title: title,
                image: image
            });

        } else {

            button.textContent = "♡";

            favorites =
                favorites.filter(
                    item => item.title !== title
                );

        }


        updateFavorites();

    });

});


function updateFavorites() {

    if (favorites.length === 0) {

        favoriteList.innerHTML = `

            <div class="empty">

                <div>♡</div>

                <h3>No favorites yet</h3>

                <p>
                    Tap the heart on a card
                    to save it here.
                </p>

            </div>

        `;

        return;
    }


    favoriteList.innerHTML = "";


    favorites.forEach(item => {

        const card =
            document.createElement("article");

        card.className = "card";


        card.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.title}"
            >

            <div class="card-info">

                <span>SAVED</span>

                <h3>${item.title}</h3>

                <p>
                    Saved to your collection.
                </p>

            </div>

            <button class="favorite active">
                ♥
            </button>

        `;


        favoriteList.appendChild(card);

    });

}


/* =================================
   SEARCH
================================= */

const searchInput =
    document.getElementById("searchInput");


const cards =
    document.querySelectorAll(".card");


searchInput.addEventListener("input", () => {

    const search =
        searchInput.value.toLowerCase();


    cards.forEach(card => {

        const text =
            card.textContent.toLowerCase();


        if (text.includes(search)) {

            card.style.display = "flex";

        } else {

            card.style.display = "none";

        }

    });

});


/* =================================
   HERO BUTTON
================================= */

const heroBtn =
    document.querySelector(".hero-btn");


heroBtn.addEventListener("click", () => {

    document
        .querySelector('[data-page="explorePage"]')
        .click();

});

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("./sw.js")
            .then(() => {
                console.log("Nova App siap digunakan!");
            })
            .catch(error => {
                console.log("Service Worker gagal:", error);
            });

    });

}

/* =========================
   PWA SERVICE WORKER
========================= */

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker
            .register("./sw.js")
            .then(() => {

                console.log(
                    "Nova PWA berhasil aktif!"
                );

            })
            .catch(error => {

                console.error(
                    "PWA Error:",
                    error
                );

            });

    });

}
// ---animasi hamburger-menu---
const navbarNav = document.querySelector('.navbar-nav');
const hamburger = document.querySelector('#hamburger-menu');

// Ketika hamburger menu di klik
hamburger.onclick = (e) => {
    e.preventDefault(); // Mencegah loncatan link
    navbarNav.classList.toggle('slide');
};

// 2. Klik di luar sidebar untuk menghilangkan nav
document.addEventListener('click', function (e) {
    // Jika yang diklik bukan tombol hamburger DAN bukan area menu navigasi
    if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
        navbarNav.classList.remove('slide');
    }
});
// ---end hamburger menu---


// animasi section gallery
// const slidesContainer = document.getElementById("slides");
// const totalSlides = document.querySelectorAll(".slide").length;
// let currentIndex = 0;

// function moveSlide() {
//     currentIndex++;

// Jika sudah di ujung, balik lagi ke awal
// if (currentIndex >= totalSlides) {
//     currentIndex = 0;
// }

// Geser container berdasarkan index (0%, -100%, -200%, dst)
// const offset = -currentIndex * 100;
// slidesContainer.style.transform = `translateX(${offset}%)`;
// }

// Jalankan otomatis setiap 3 detik (3000ms)
// setInterval(moveSlide, 3000);



// ---animasi navbar .search-form---
const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');
const searchBtn = document.querySelector('#search-btn');

//  memunculkan input search
searchBtn.onclick = (e) => {
    e.preventDefault();
    searchForm.classList.toggle('active');
    searchBox.focus();
};

// menghilangkan input search 
document.addEventListener('click', function (e) {
    // Jika yang diklik bukan tombol hamburger DAN bukan area menu navigasi
    if (!searchBtn.contains(e.target) && !searchForm.contains(e.target)) {
        searchForm.classList.remove('active');
    }
});
// ---end navbar animation---



// ---animasi shopping cart btn---
const shoppingBtn = document.querySelector('#shopping-btn');
const shoppingCart = document.querySelector('.shopping-cart');

// untuk memunculkan animasi
shoppingBtn.onclick = (e) => {
    e.preventDefault();
    shoppingCart.classList.toggle('active');
}

// untuk menghilangkan animasi
document.addEventListener('click', function (e) {
    if (!shoppingBtn.contains(e.target) && !shoppingCart.contains(e.target)) {
        shoppingCart.classList.remove('active');
    }
});
// ---end animation shopping cart---



// ---modal box detail---
// ---bedugul bali---
// const itemDetailModalB = document.querySelector('#item-detail-modal-bedugul');
// const itemDetailBtnB = document.querySelectorAll('.item-detail-btn-bedugul');

// itemDetailBtnB.forEach((btn) => {
//     btn.onclick = (e) => {
//         itemDetailModalB.style.display = 'flex';
//         e.preventDefault();
//     }
// });

//klick tombol close items
// document.querySelector('.modal .bedugul').onclick = (e) => {
//     itemDetailModalB.style.display = 'none';
//     e.preventDefault();
// }



// ---item modal detail---
// ---ubud bali---
// const itemDetailModalU = document.querySelector('#item-detail-modal-ubud');
// const itemDetailBtnU = document.querySelectorAll('.item-detail-btn-ubud');

// itemDetailBtnU.forEach((btn) => {
//     btn.onclick = (e) => {
//         itemDetailModalU.style.display = 'flex';
//         e.preventDefault();
//     }
// });

//klick tombol close items
// document.querySelector('.modal .ubud').onclick = (e) => {
//     itemDetailModalU.style.display = 'none';
//     e.preventDefault();
// }


// ---item modal detail---
// ---lempuyang temple---
// const itemDetailModalT = document.querySelector('#item-detail-modal-temple');
// const itemDetailBtnT = document.querySelectorAll('.item-detail-btn-temple');

// itemDetailBtnT.forEach((btn) => {
//     btn.onclick = (e) => {
//         itemDetailModalT.style.display = 'flex';
//         e.preventDefault();
//     }
// });

//klick tombol close items
// document.querySelector('.modal .temple').onclick = (e) => {
//     itemDetailModalT.style.display = 'none';
//     e.preventDefault();
// }




// #. Close Modal Logic (via clicking outside)
// Use addEventListener so you don't overwrite other window clicks!
// window.addEventListener('click', (e) => {
//     if (e.target.classList.contains('modal')) {
//         e.target.style.display = 'none';
//     }
// });
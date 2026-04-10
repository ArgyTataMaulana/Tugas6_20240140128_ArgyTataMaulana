// Isi file js/script.js
alert("Selamat datang di halaman Chord Lagu Terlalu Lama - Vierra!");

// Isi file js/script.js
const gambarPesan = document.querySelector('#image img');

gambarPesan.addEventListener('click', function() {
    alert("Cieee... nungguin kepastian ya? Jangan terlalu lama!");
});

// Isi file js/script.js
const judulLagu = document.querySelector('#judul h1');

judulLagu.onclick = function() {
    alert("Lagu ini dipopulerkan oleh Vierra.");
};

// Isi file js/script.js
const audio = document.querySelector('audio');

audio.onplay = function() {
    alert("Selamat mendengarkan! Jangan baper ya...");
};
// Nampilin alert kalau video gagal load
var video = document.querySelector("video");
video.onerror = function () {
    alert("Video tidak ditemukan!");
};

// Nampilin alert kalau audio gagal load
var audio = document.querySelector("audio");
audio.onerror = function () {
    alert("Audio tidak ditemukan!");
};  
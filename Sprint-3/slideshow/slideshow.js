const images = [
  "./assets/cute-cat-a.png",
  "./assets/cute-cat-b.jpg",
  "./assets/cute-cat-c.jpg",
  "./assets/cute-cat-d.avif",
];

let currentIndex = 0;
let slideshowInterval = null;

const carouselImg = document.getElementById("carousel-img");

const backwardBtn = document.getElementById("backward-btn");
const forwardBtn = document.getElementById("forward-btn");

const autoBackwardBtn = document.getElementById("auto-backward-btn");
const stopBtn = document.getElementById("stop-btn");
const autoForwardBtn = document.getElementById("auto-forward-btn");

function showImage() {
  carouselImg.src = images[currentIndex];
}

function nextImage() {
  currentIndex++;

  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  showImage();
}

function previousImage() {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }

  showImage();
}

function stopSlideshow() {
  clearInterval(slideshowInterval);
  slideshowInterval = null;
}

backwardBtn.addEventListener("click", function () {
  stopSlideshow();
  previousImage();
});

forwardBtn.addEventListener("click", function () {
  stopSlideshow();
  nextImage();
});

autoForwardBtn.addEventListener("click", function () {
  stopSlideshow();

  slideshowInterval = setInterval(function () {
    nextImage();
  }, 3000);
});

autoBackwardBtn.addEventListener("click", function () {
  stopSlideshow();

  slideshowInterval = setInterval(function () {
    previousImage();
  }, 5000);
});

stopBtn.addEventListener("click", function () {
  stopSlideshow();
});

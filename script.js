const IMAGE_URL = "https://spyimagecap.vercel.app/quality";
const POLL_INTERVAL_MS = 5000;
let refreshTimer = null;

function showLoadingState() {
  document.getElementById("status").textContent = "Waiting for image from SpyImageCap...";
  const placeholder = document.getElementById("placeholder");
  placeholder.style.display = "block";
  placeholder.textContent = "Waiting for image...";
  document.getElementById("preview").style.display = "none";
}

function showErrorState() {
  document.getElementById("status").textContent = "No image available yet. Retrying...";
  const placeholder = document.getElementById("placeholder");
  placeholder.style.display = "block";
  placeholder.textContent = "Could not load image";
  document.getElementById("preview").style.display = "none";
}

function showImageLoaded() {
  document.getElementById("status").textContent = "Image received.";
  document.getElementById("placeholder").style.display = "none";
  document.getElementById("preview").style.display = "block";
}

function scheduleRetry() {
  if (refreshTimer) {
    clearTimeout(refreshTimer);
  }
  refreshTimer = setTimeout(loadImage, POLL_INTERVAL_MS);
}

function loadImage() {
  const preview = document.getElementById("preview");

  showLoadingState();

  const img = new Image();
  img.onload = () => {
    preview.src = img.src;
    showImageLoaded();
    scheduleRetry();
  };

  img.onerror = () => {
    showErrorState();
    scheduleRetry();
  };

  img.src = `${IMAGE_URL}?_=${Date.now()}`;
}

window.addEventListener("beforeunload", () => {
  if (refreshTimer) {
    clearTimeout(refreshTimer);
  }
});

loadImage();
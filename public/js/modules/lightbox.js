import state from './galleryState.js';
import { downloadFile } from './galleryUI.js';

let currentLightboxIndex = 0;

export function setupLightbox() {
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-next").addEventListener("click", nextImage);
    document.getElementById("lightbox-prev").addEventListener("click", prevImage);

    document.getElementById("lightbox-modal").addEventListener("click", (e) => {
        if (e.target.id === "lightbox-modal") {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (e) => {
        const lightbox = document.getElementById("lightbox-modal");
        if (lightbox.style.display === "flex") {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowRight") nextImage();
            if (e.key === "ArrowLeft") prevImage();
        }
    });
}

export function openLightbox(image) {
    if (image.type !== "image") {
        downloadFile(image);
        return;
    }
    currentLightboxIndex = state.allImages.findIndex((img) => img.key === image.key);
    showLightboxImage(currentLightboxIndex);
    document.getElementById("lightbox-modal").style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeLightbox() {
    document.getElementById("lightbox-modal").style.display = "none";
    document.body.style.overflow = "auto";
}

function showLightboxImage(index) {
    if (index < 0 || index >= state.allImages.length) return;

    currentLightboxIndex = index;
    const image = state.allImages[index];

    document.getElementById("lightbox-image").src = image.url;
    document.getElementById("lightbox-name").textContent = image.name;
    document.getElementById("lightbox-counter").textContent = `${index + 1} / ${state.allImages.length}`;

    document.getElementById("lightbox-prev").style.display = index === 0 ? "none" : "block";
    document.getElementById("lightbox-next").style.display = index === state.allImages.length - 1 ? "none" : "block";
}

function nextImage() {
    if (currentLightboxIndex < state.allImages.length - 1) {
        showLightboxImage(currentLightboxIndex + 1);
    }
}

function prevImage() {
    if (currentLightboxIndex > 0) {
        showLightboxImage(currentLightboxIndex - 1);
    }
}

window.openLightbox = openLightbox;

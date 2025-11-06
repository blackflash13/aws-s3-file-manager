import { formatFileSize, formatDate } from './utils.js';
import state from './galleryState.js';

export function createImageCard(image) {
    const card = document.createElement("div");
    card.className = "image-card";
    card.dataset.imageKey = image.key;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "image-checkbox";
    checkbox.style.display = state.selectionMode ? "block" : "none";
    checkbox.checked = state.selectedImages.has(image.key);
    checkbox.addEventListener("click", (e) => {
        e.stopPropagation();
    });
    checkbox.addEventListener("change", (e) => {
        e.stopPropagation();
        toggleImageSelection(image.key, checkbox);
    });

    const contentDiv = document.createElement("div");
    contentDiv.className = "image-content";

    if (image.type === "image") {
        const img = document.createElement("img");
        img.src = image.url;
        img.alt = image.name;
        img.loading = "lazy";
        img.addEventListener("click", (e) => {
            e.stopPropagation();
            if (!state.selectionMode) {
                window.openLightbox(image);
            }
        });
        img.style.cursor = "pointer";
        contentDiv.appendChild(img);
    } else {
        const fileIcon = document.createElement("div");
        fileIcon.className = "file-icon";

        let icon = "📄";
        if (image.extension === "pdf") {
            icon = "📕";
        } else if (image.extension === "doc" || image.extension === "docx") {
            icon = "📘";
        }

        fileIcon.innerHTML = `
            <div class="file-icon-content">
                <div class="file-icon-symbol">${icon}</div>
                <div class="file-extension">.${image.extension}</div>
            </div>
        `;
        contentDiv.appendChild(fileIcon);
    }

    const overlay = document.createElement("div");
    overlay.className = "image-overlay";

    const info = document.createElement("div");
    info.className = "image-info";
    info.innerHTML = `
        <p class="image-name" title="${image.name}">${image.name}</p>
        <p class="image-size">${formatFileSize(image.size)}</p>
        <p class="image-date">${formatDate(image.lastModified)}</p>
    `;

    const downloadBtn = document.createElement("button");
    downloadBtn.className = "btn-download";
    downloadBtn.innerHTML = "⬇️ Download";
    downloadBtn.onclick = (e) => {
        e.stopPropagation();
        if (!state.selectionMode) {
            downloadFile(image);
        }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn-delete";
    deleteBtn.innerHTML = "🗑️ Delete";
    deleteBtn.onclick = (e) => {
        e.stopPropagation();
        if (!state.selectionMode) {
            window.showDeleteModal(image);
        }
    };

    overlay.appendChild(info);
    if (!state.selectionMode) {
        overlay.appendChild(downloadBtn);
        overlay.appendChild(deleteBtn);
    }

    card.appendChild(checkbox);
    card.appendChild(contentDiv);
    card.appendChild(overlay);

    card.addEventListener("click", () => {
        if (state.selectionMode) {
            checkbox.checked = !checkbox.checked;
            toggleImageSelection(image.key, checkbox);
        }
    });

    if (state.selectedImages.has(image.key)) {
        card.classList.add("selected");
    }

    return card;
}

export function toggleImageSelection(imageKey, checkbox) {
    const card = document.querySelector(`[data-image-key="${imageKey}"]`);

    if (state.selectedImages.has(imageKey)) {
        state.selectedImages.delete(imageKey);
        card?.classList.remove("selected");
    } else {
        state.selectedImages.add(imageKey);
        card?.classList.add("selected");
    }

    updateSelectedCount();
    updateSelectAllCheckbox();
}

export function updateSelectedCount() {
    const count = state.selectedImages.size;
    document.getElementById("selected-count").textContent = `${count} selected`;
    document.getElementById("bulk-delete-btn").disabled = count === 0;
}

export function updateSelectAllCheckbox() {
    const selectAllCheckbox = document.getElementById("select-all");
    if (state.selectedImages.size === 0) {
        selectAllCheckbox.checked = false;
        selectAllCheckbox.indeterminate = false;
    } else if (state.selectedImages.size === state.allImages.length) {
        selectAllCheckbox.checked = true;
        selectAllCheckbox.indeterminate = false;
    } else {
        selectAllCheckbox.checked = false;
        selectAllCheckbox.indeterminate = true;
    }
}

export function downloadFile(file) {
    const link = document.createElement("a");
    link.href = file.url;
    link.download = file.name;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

export function enterSelectionMode() {
    state.enterSelectionMode();

    document.getElementById("bulk-actions").style.display = "flex";
    document.getElementById("image-count").style.display = "none";

    document.querySelectorAll(".image-checkbox").forEach((cb) => (cb.style.display = "block"));
    document.querySelectorAll(".btn-delete").forEach((btn) => (btn.style.display = "none"));
    document.querySelectorAll(".image-card").forEach((card) => {
        card.classList.add("selection-mode");
    });

    updateSelectedCount();
}

export function exitSelectionMode() {
    state.exitSelectionMode();

    document.getElementById("bulk-actions").style.display = "none";
    document.getElementById("image-count").style.display = "block";
    document.getElementById("select-all").checked = false;

    document.querySelectorAll(".image-checkbox").forEach((cb) => {
        cb.style.display = "none";
        cb.checked = false;
    });
    document.querySelectorAll(".btn-delete").forEach((btn) => (btn.style.display = "inline-block"));
    document.querySelectorAll(".image-card").forEach((card) => {
        card.classList.remove("selection-mode", "selected");
    });
}

import { showDeleteModal } from './deleteModal.js';
import { enterSelectionMode, exitSelectionMode, updateSelectedCount, updateSelectAllCheckbox } from './galleryUI.js';
import state from './galleryState.js';

export function setupBulkActions() {
    const enableSelectionBtn = document.getElementById("enable-selection-btn");
    const cancelSelectionBtn = document.getElementById("cancel-selection-btn");
    const bulkDeleteBtn = document.getElementById("bulk-delete-btn");
    const selectAllCheckbox = document.getElementById("select-all");

    enableSelectionBtn.addEventListener("click", enterSelectionMode);
    cancelSelectionBtn.addEventListener("click", exitSelectionMode);
    bulkDeleteBtn.addEventListener("click", bulkDelete);
    selectAllCheckbox.addEventListener("change", toggleSelectAll);
}

function toggleSelectAll(e) {
    if (e.target.checked) {
        state.selectAll();
        document.querySelectorAll(".image-card").forEach((card) => {
            const key = card.dataset.imageKey;
            const checkbox = card.querySelector(".image-checkbox");
            card.classList.add("selected");
            if (checkbox) checkbox.checked = true;
        });
    } else {
        state.deselectAll();
        document.querySelectorAll(".image-card").forEach((card) => {
            card.classList.remove("selected");
            const checkbox = card.querySelector(".image-checkbox");
            if (checkbox) checkbox.checked = false;
        });
    }
    updateSelectedCount();
}

function bulkDelete() {
    if (state.selectedImages.size === 0) return;

    const imagesToDelete = state.allImages.filter((img) =>
        state.selectedImages.has(img.key)
    );
    showDeleteModal(imagesToDelete);
}

import { bulkDeleteFiles, deleteFile } from './api.js';
import { showError, showSuccess } from './utils.js';
import { loadImages } from './galleryLoader.js';
import { exitSelectionMode } from './galleryUI.js';
import state from './galleryState.js';

export function setupDeleteModal() {
    document.getElementById("cancel-delete").addEventListener("click", hideDeleteModal);
    document.getElementById("confirm-delete").addEventListener("click", deleteImage);

    document.getElementById("delete-modal").addEventListener("click", (e) => {
        if (e.target.id === "delete-modal") {
            hideDeleteModal();
        }
    });
}

export function showDeleteModal(image) {
    state.setImageToDelete(image);
    const modal = document.getElementById("delete-modal");
    const modalImage = document.getElementById("modal-image");
    const modalImageName = document.getElementById("modal-image-name");
    const modalMessage = document.getElementById("delete-modal-message");
    const modalImagePreview = document.getElementById("modal-image-preview");

    if (Array.isArray(image)) {
        modalMessage.textContent = `Are you sure you want to delete ${image.length} file(s)?`;
        modalImagePreview.style.display = "none";
    } else {
        modalMessage.textContent = "Are you sure you want to delete this file?";
        modalImagePreview.style.display = "block";

        if (image.type === "image") {
            modalImage.src = image.url;
            modalImage.style.display = "block";
        } else {
            modalImage.style.display = "none";
        }
        modalImageName.textContent = image.name;
    }

    modal.style.display = "flex";
}

function hideDeleteModal() {
    const modal = document.getElementById("delete-modal");
    modal.style.display = "none";
    state.clearImageToDelete();
}

async function deleteImage() {
    if (!state.imageToDelete) return;

    const confirmBtn = document.getElementById("confirm-delete");
    const originalText = confirmBtn.textContent;
    confirmBtn.disabled = true;
    confirmBtn.textContent = "Deleting...";

    try {
        if (Array.isArray(state.imageToDelete)) {
            const keys = state.imageToDelete.map((image) => image.key);
            const data = await bulkDeleteFiles(keys);

            hideDeleteModal();
            if (data.success) {
                if (data.failCount === 0) {
                    showSuccess(`${data.successCount} file(s) deleted successfully!`);
                } else {
                    showError(`${data.successCount} deleted, ${data.failCount} failed`);
                }
            } else {
                showError(data.message);
            }

            const wasInSelectionMode = state.selectionMode;
            state.clearSelection();
            state.resetPagination();
            document.getElementById("gallery").innerHTML = "";
            if (wasInSelectionMode) {
                state.selectionMode = false;
                await loadImages();
                exitSelectionMode();
            } else {
                loadImages();
            }
        } else {
            const data = await deleteFile(state.imageToDelete.key);

            if (data.success) {
                hideDeleteModal();
                showSuccess("File deleted successfully!");
                state.resetPagination();
                document.getElementById("gallery").innerHTML = "";
                loadImages();
            } else {
                showError(data.message);
                confirmBtn.disabled = false;
                confirmBtn.textContent = originalText;
            }
        }
    } catch (error) {
        showError("Failed to delete file: " + error.message);
        confirmBtn.disabled = false;
        confirmBtn.textContent = originalText;
    }
}

window.showDeleteModal = showDeleteModal;

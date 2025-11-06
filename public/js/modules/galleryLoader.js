import { fetchFiles } from './api.js';
import { showError } from './utils.js';
import { createImageCard } from './galleryUI.js';
import { updatePaginationUI } from './pagination.js';
import state from './galleryState.js';

export async function loadImages() {
    const loading = document.getElementById("loading");
    const gallery = document.getElementById("gallery");
    const emptyState = document.getElementById("empty-state");
    const errorMessage = document.getElementById("error-message");
    const imageCount = document.getElementById("image-count");
    const count = document.getElementById("count");

    if (state.isLoading) return;
    state.isLoading = true;

    loading.style.display = "flex";
    gallery.innerHTML = "";
    emptyState.style.display = "none";
    errorMessage.style.display = "none";
    imageCount.style.display = "none";

    try {
        const token = state.getPageToken(state.currentPage - 1);
        const data = await fetchFiles(state.PAGINATION_LIMIT, token);

        loading.style.display = "none";
        state.isLoading = false;

        if (!data.success) {
            showError(data.message);
            return;
        }

        if (data.files.length === 0 && state.currentPage === 1) {
            emptyState.style.display = "flex";
            return;
        }

        state.setImages(data.files);

        imageCount.style.display = "block";
        const startNum = (state.currentPage - 1) * state.PAGINATION_LIMIT + 1;
        const endNum = startNum + data.files.length - 1;
        const pageInfo = data.pagination.hasMore
            ? `Showing ${startNum}-${endNum} files | Page ${state.currentPage} of ${state.totalPages}+`
            : `Showing ${startNum}-${endNum} files | Page ${state.currentPage} of ${state.totalPages}`;
        count.textContent = pageInfo;

        data.files.forEach((image) => {
            const imageCard = createImageCard(image);
            gallery.appendChild(imageCard);
        });

        state.updatePagination(data.pagination.hasMore, data.pagination.nextToken);
        updatePaginationUI();
    } catch (error) {
        loading.style.display = "none";
        state.isLoading = false;
        showError("Failed to load files: " + error.message);
    }
}

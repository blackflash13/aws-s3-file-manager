import { loadImages } from './modules/galleryLoader.js';
import { setupPagination } from './modules/pagination.js';
import { setupBulkActions } from './modules/bulkActions.js';
import { setupDeleteModal } from './modules/deleteModal.js';
import { setupLightbox } from './modules/lightbox.js';

document.addEventListener("DOMContentLoaded", () => {
    loadImages();
    setupPagination();
    setupBulkActions();
    setupDeleteModal();
    setupLightbox();
});

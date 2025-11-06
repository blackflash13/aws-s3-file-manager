class GalleryState {
    constructor() {
        this.imageToDelete = null;
        this.selectedImages = new Set();
        this.selectionMode = false;
        this.allImages = [];
        this.pageTokens = [null];
        this.currentPage = 1;
        this.totalPages = 1;
        this.isLoading = false;
        this.PAGINATION_LIMIT = 50;
    }

    reset() {
        this.imageToDelete = null;
        this.selectedImages.clear();
        this.selectionMode = false;
        this.allImages = [];
        this.pageTokens = [null];
        this.currentPage = 1;
        this.totalPages = 1;
        this.isLoading = false;
    }

    resetPagination() {
        this.pageTokens = [null];
        this.currentPage = 1;
        this.totalPages = 1;
        this.allImages = [];
    }

    setImages(images) {
        this.allImages = images;
    }

    addPageToken(pageIndex, token) {
        this.pageTokens[pageIndex] = token;
    }

    getPageToken(pageIndex) {
        return this.pageTokens[pageIndex] || null;
    }

    toggleImageSelection(imageKey) {
        if (this.selectedImages.has(imageKey)) {
            this.selectedImages.delete(imageKey);
        } else {
            this.selectedImages.add(imageKey);
        }
    }

    clearSelection() {
        this.selectedImages.clear();
    }

    selectAll() {
        this.allImages.forEach(image => {
            this.selectedImages.add(image.key);
        });
    }

    deselectAll() {
        this.selectedImages.clear();
    }

    enterSelectionMode() {
        this.selectionMode = true;
        this.selectedImages.clear();
    }

    exitSelectionMode() {
        this.selectionMode = false;
        this.selectedImages.clear();
    }

    setImageToDelete(image) {
        this.imageToDelete = image;
    }

    clearImageToDelete() {
        this.imageToDelete = null;
    }

    nextPage() {
        if (this.currentPage < this.totalPages) {
            this.currentPage++;
        }
    }

    previousPage() {
        if (this.currentPage > 1) {
            this.currentPage--;
        }
    }

    setPage(pageNum) {
        if (pageNum >= 1 && pageNum <= this.totalPages) {
            this.currentPage = pageNum;
        }
    }

    updatePagination(hasMore, nextToken) {
        if (hasMore) {
            if (!this.pageTokens[this.currentPage]) {
                this.pageTokens[this.currentPage] = nextToken;
            }
            this.totalPages = Math.max(this.totalPages, this.currentPage + 1);
        } else {
            this.totalPages = this.currentPage;
        }
    }
}

export default new GalleryState();

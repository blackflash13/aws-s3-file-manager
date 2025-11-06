import state from './galleryState.js';
import { loadImages } from './galleryLoader.js';

export function setupPagination() {
    const prevBtn = document.getElementById("prev-page-btn");
    const nextBtn = document.getElementById("next-page-btn");

    prevBtn.addEventListener("click", () => {
        if (state.currentPage > 1 && !state.isLoading) {
            state.previousPage();
            loadImages();
        }
    });

    nextBtn.addEventListener("click", () => {
        if (state.currentPage < state.totalPages && !state.isLoading) {
            state.nextPage();
            loadImages();
        }
    });
}

export function updatePaginationUI() {
    const paginationContainer = document.getElementById("pagination-container");
    const prevBtn = document.getElementById("prev-page-btn");
    const nextBtn = document.getElementById("next-page-btn");
    const pageNumbers = document.getElementById("page-numbers");

    if (state.totalPages > 1) {
        paginationContainer.style.display = "flex";

        prevBtn.disabled = state.currentPage === 1;
        nextBtn.disabled = state.currentPage === state.totalPages;

        pageNumbers.innerHTML = "";

        const maxVisible = 5;
        let startPage = Math.max(1, state.currentPage - Math.floor(maxVisible / 2));
        let endPage = Math.min(state.totalPages, startPage + maxVisible - 1);

        if (endPage - startPage < maxVisible - 1) {
            startPage = Math.max(1, endPage - maxVisible + 1);
        }

        if (startPage > 1) {
            const firstBtn = createPageButton(1);
            pageNumbers.appendChild(firstBtn);
            if (startPage > 2) {
                const dots = document.createElement("span");
                dots.className = "page-dots";
                dots.textContent = "...";
                pageNumbers.appendChild(dots);
            }
        }

        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = createPageButton(i);
            pageNumbers.appendChild(pageBtn);
        }

        if (endPage < state.totalPages) {
            if (endPage < state.totalPages - 1) {
                const dots = document.createElement("span");
                dots.className = "page-dots";
                dots.textContent = "...";
                pageNumbers.appendChild(dots);
            }
            const lastBtn = createPageButton(state.totalPages);
            pageNumbers.appendChild(lastBtn);
        }
    } else {
        paginationContainer.style.display = "none";
    }
}

function createPageButton(pageNum) {
    const btn = document.createElement("button");
    btn.className = pageNum === state.currentPage ? "page-btn page-btn-active" : "page-btn";
    btn.textContent = pageNum;
    btn.addEventListener("click", () => {
        if (pageNum !== state.currentPage && !state.isLoading) {
            state.setPage(pageNum);
            loadImages();
        }
    });
    return btn;
}

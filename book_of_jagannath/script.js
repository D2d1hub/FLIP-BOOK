const pages = document.querySelectorAll('.page');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let currentPage = 0;
const totalPages = pages.length;

// Initialize z-indices
// Pages are stacked: Page 1 (top) -> Page N (bottom)
// When flipped, they need to reverse order visually on the left stack
function updateZIndexes() {
    pages.forEach((page, index) => {
        if (index < currentPage) {
            // Page is flipped (on the left)
            // The first flipped page (index 0) should be at the bottom of the left stack
            // The last flipped page (index currentPage - 1) should be at the top of the left stack
            page.style.zIndex = index + 1;
        } else {
            // Page is not flipped (on the right)
            // The current page (index currentPage) should be at the top of the right stack
            // The last page (index totalPages - 1) should be at the bottom
            page.style.zIndex = totalPages - index;
        }
    });
}

function flipToPage(pageNum) {
    if (pageNum < 0 || pageNum > totalPages) return;

    // If moving forward (next)
    if (pageNum > currentPage) {
        for (let i = currentPage; i < pageNum; i++) {
            pages[i].classList.add('flipped');
        }
    }
    // If moving backward (prev)
    else if (pageNum < currentPage) {
        for (let i = currentPage - 1; i >= pageNum; i--) {
            pages[i].classList.remove('flipped');
        }
    }

    currentPage = pageNum;
    updateZIndexes();
}

nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages) {
        flipToPage(currentPage + 1);
    }
});

prevBtn.addEventListener('click', () => {
    if (currentPage > 0) {
        flipToPage(currentPage - 1);
    }
});

// Allow clicking on pages to flip
pages.forEach((page, index) => {
    page.addEventListener('click', () => {
        if (index === currentPage) {
            // Clicked on the top right page -> Flip forward
            flipToPage(currentPage + 1);
        } else if (index === currentPage - 1) {
            // Clicked on the top left page -> Flip backward
            flipToPage(currentPage - 1);
        }
    });
});

// Initial setup
updateZIndexes();

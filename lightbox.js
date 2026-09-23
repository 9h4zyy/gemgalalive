/**
 * Gemgala Image Lightbox / Pop-up Viewer
 * Automatically attaches to all images in .img-preview-box or .zoomable-img
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Inject modal markup if not present
    if (!document.getElementById('image-modal')) {
        const modalHTML = `
        <div id="image-modal" class="fixed inset-0 z-[100] hidden flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4 transition-all duration-300 opacity-0">
            <div class="relative max-w-5xl max-h-[92vh] w-full flex flex-col items-center justify-center" id="modal-content">
                <button id="modal-close-btn" aria-label="Close image popup" class="absolute -top-12 right-0 sm:top-3 sm:right-3 bg-slate-900/90 hover:bg-gemgala text-white p-2.5 rounded-full border border-slate-700 shadow-xl focus:outline-none transition-all hover:scale-110 z-10">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
                <div class="p-1 bg-gradient-to-tr from-gemgala to-emerald-300 rounded-2xl shadow-2xl">
                    <img id="modal-img" src="" alt="Full view preview" class="max-h-[80vh] max-w-full rounded-xl border border-slate-800 object-contain bg-slate-900">
                </div>
                <p id="modal-caption" class="text-white text-center mt-3 font-semibold text-sm bg-slate-900/90 px-5 py-2 rounded-full border border-slate-700 shadow-md max-w-xl truncate"></p>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');
    const closeBtn = document.getElementById('modal-close-btn');

    function openModal(src, altText) {
        modalImg.src = src;
        modalCaption.textContent = altText || 'Gemgala Image Guide Preview';
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
        }, 10);
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.add('opacity-0');
        setTimeout(() => {
            modal.classList.add('hidden');
            modalImg.src = '';
            document.body.style.overflow = '';
        }, 300);
    }

    // Attach click listener to all images inside .img-preview-box or with class .zoomable-img
    const images = document.querySelectorAll('.img-preview-box img, img.zoomable-img');
    images.forEach(img => {
        img.classList.add('zoomable-img');
        img.removeAttribute('title'); // Remove native ugly browser tooltip popup
        img.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(img.src, img.alt);
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
});

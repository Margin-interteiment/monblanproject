// Initialize Flatpickr calendars
document.addEventListener('DOMContentLoaded', function () {
    // Date From picker
    const dateFrom = flatpickr('#date-from', {
        dateFormat: 'd-m-Y',
        allowInput: true,
        onOpen: function () {
            this.set('maxDate', document.getElementById('date-to').value || null);
        }
    });

    // Date To picker
    const dateTo = flatpickr('#date-to', {
        dateFormat: 'd-m-Y',
        allowInput: true,
        defaultDate: '09-08-2016',
        onOpen: function () {
            this.set('minDate', document.getElementById('date-from').value || null);
        }
    });

    // Clear date buttons
    document.querySelectorAll('.clear-date').forEach(btn => {
        btn.addEventListener('click', function () {
            const targetId = this.getAttribute('data-target');
            const input = document.getElementById(targetId);
            if (input) {
                input._flatpickr.clear();
            }
        });
    });

    // View toggle functionality
    const postsContainer = document.getElementById('posts-container');
    const gridViewBtn = document.getElementById('grid-view-btn');
    const listViewBtn = document.getElementById('list-view-btn');

    gridViewBtn.addEventListener('click', function () {
        if (!this.classList.contains('active')) {
            // Animate transition
            postsContainer.style.opacity = '0';
            postsContainer.style.transform = 'scale(0.98)';

            setTimeout(() => {
                postsContainer.classList.remove('list-view');
                postsContainer.classList.add('grid-view');

                // Re-trigger animations for cards
                const cards = postsContainer.querySelectorAll('.post-card');
                cards.forEach((card, index) => {
                    card.style.animation = 'none';
                    card.offsetHeight; // Trigger reflow
                    card.style.animation = `fadeIn 0.4s ease ${index * 0.05}s both`;
                });

                postsContainer.style.opacity = '1';
                postsContainer.style.transform = 'scale(1)';
            }, 200);

            this.classList.add('active');
            listViewBtn.classList.remove('active');
        }
    });

    listViewBtn.addEventListener('click', function () {
        if (!this.classList.contains('active')) {
            // Animate transition
            postsContainer.style.opacity = '0';
            postsContainer.style.transform = 'scale(0.98)';

            setTimeout(() => {
                postsContainer.classList.remove('grid-view');
                postsContainer.classList.add('list-view');

                // Re-trigger animations for cards
                const cards = postsContainer.querySelectorAll('.post-card');
                cards.forEach((card, index) => {
                    card.style.animation = 'none';
                    card.offsetHeight; // Trigger reflow
                    card.style.animation = `slideIn 0.4s ease ${index * 0.05}s both`;
                });

                postsContainer.style.opacity = '1';
                postsContainer.style.transform = 'scale(1)';
            }, 200);

            this.classList.add('active');
            gridViewBtn.classList.remove('active');
        }
    });

    // Load more button (demo functionality)
    const loadMoreBtn = document.querySelector('.load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function () {
            this.textContent = 'LOADING...';
            setTimeout(() => {
                this.textContent = 'LOAD MORE';
                // Here you would typically load more posts via AJAX
                alert('Load more functionality - connect to your data source');
            }, 1000);
        });
    }
});

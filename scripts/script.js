
    // Search functionality
    document.getElementById('searchSkills').addEventListener('input', function() {
        const query = this.value.toLowerCase();
        const items = document.querySelectorAll('.skill-item');
        let visibleCount = 0;

        items.forEach(item => {
            const skillName = item.dataset.skill?.toLowerCase() || '';
            const description = item.querySelector('.skill-description')?.textContent?.toLowerCase() || '';
            const matches = skillName.includes(query) || description.includes(query);
            item.style.display = matches ? '' : 'none';
            if (matches) visibleCount++;
        });

        // Show/hide empty state
        document.getElementById('emptyState').style.display = visibleCount === 0 ? 'block' : 'none';
    });

    // Filter functionality
    document.querySelectorAll('.btn-filter').forEach(btn => {
        btn.addEventListener('click', function() {
            // Toggle active class
            document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.dataset.filter;
            const categories = document.querySelectorAll('.skill-category');

            categories.forEach(category => {
                if (filter === 'all' || category.dataset.category === filter) {
                    category.style.display = '';
                } else {
                    category.style.display = 'none';
                }
            });

            // Reset search
            document.getElementById('searchSkills').value = '';
        });
    });

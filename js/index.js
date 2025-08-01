document.querySelectorAll('.nav-link').forEach((item) => {
    item.addEventListener('click', function (e) {
        // Remove 'active' class from all nav links
        document.querySelectorAll('.nav-link').forEach((link) => {
            link.classList.remove('active');
        });
        // Add 'active' class to the clicked link
        e.target.classList.add('active');
    });
});
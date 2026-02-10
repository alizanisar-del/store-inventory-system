window.addEventListener('DOMContentLoaded', event => {

    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        // Persist sidebar toggle state
        if (localStorage.getItem('sb|sidebar-toggle') === 'true') {
            document.body.classList.add('sb-sidenav-toggled');
        }

        sidebarToggle.addEventListener('click', event => {
            event.preventDefault();
            document.body.classList.toggle('sb-sidenav-toggled');
            localStorage.setItem('sb|sidebar-toggle', document.body.classList.contains('sb-sidenav-toggled'));
        });
    }

    // Highlight active link in sidebar
    const path = window.location.pathname;
    const page = path.split("/").pop() || "index.html";

    const sidebarLinks = document.querySelectorAll('#sidebar-wrapper .list-group-item');
    sidebarLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && (href.endsWith(page) || (page === "index.html" && href.includes("index.html")))) {
            link.classList.add('active');
        }
    });

    // Close sidebar on overlay click (mobile)
    document.addEventListener('click', function (event) {
        const sidebarWrapper = document.getElementById('sidebar-wrapper');
        const sidebarToggleBtn = document.getElementById('sidebarToggle');

        if (sidebarWrapper && sidebarToggleBtn) {
            const isClickInside = sidebarWrapper.contains(event.target);
            const isToggle = sidebarToggleBtn.contains(event.target);

            if (!isClickInside && !isToggle && document.body.classList.contains('sb-sidenav-toggled') && window.innerWidth < 768) {
                document.body.classList.remove('sb-sidenav-toggled');
            }
        }
    });
});

// js/app.js
// Main Application Logic

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Elements
    const navLinks = document.querySelectorAll('.nav-link');
    const pageSections = document.querySelectorAll('.page-section');
    const pageTitle = document.getElementById('page-title');
    // Mobile Menu Button (if still present)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');

    // --- Navigation Handling ---

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.id === 'logout-btn') return; // Skip logout link
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            pageSections.forEach(s => {
                s.classList.remove('active');
                s.classList.add('hidden');
            });

            // Add active class to clicked link
            link.classList.add('active');
            
            // Show target section
            const targetId = link.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.remove('hidden');
                targetSection.classList.add('active');
            }

            // Update Page Title
            if (pageTitle) pageTitle.textContent = link.textContent.trim();

            // Handle specific section initializations
            if (targetId === 'dashboard-section') {
                setTimeout(initDashboardCharts, 100);
            }
        });
    });




    // --- Data Rendering ---

    function renderDashboardData() {
        // Render Recent Activity
        const activityContainer = document.getElementById('activity-list');
        if (activityContainer && activityContainer.children.length === 0) {
            activityContainer.innerHTML = recentActivity.map(activity => `
                <div class="activity-item">
                    <div class="activity-icon">
                        <i data-lucide="${activity.icon}"></i>
                    </div>
                    <div class="activity-content">
                        <p>${activity.title}</p>
                        <span class="activity-time">${activity.time}</span>
                    </div>
                </div>
            `).join('');
            lucide.createIcons(); // Re-init icons for new elements
        }

        // Render Recent Transactions
        const txTableBody = document.getElementById('transactions-table-body');
        if (txTableBody && txTableBody.children.length === 0) {
            txTableBody.innerHTML = transactions.map(tx => `
                <tr>
                    <td>${tx.customer}</td>
                    <td>${tx.amount}</td>
                    <td><span class="badge ${tx.status.toLowerCase()}">${tx.status}</span></td>
                    <td>${tx.date}</td>
                </tr>
            `).join('');
        }
    }

    // Initialize Dashboard on load
    renderDashboardData();
    setTimeout(() => {
        initDashboardCharts();
    }, 100);
});

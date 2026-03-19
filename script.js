document.addEventListener("DOMContentLoaded", function () {
    // Agency Statistics - Bar Chart
    const ctxAgency = document.getElementById('agencyStatsChart');
    if (ctxAgency) {
        let agencyChart = new Chart(ctxAgency.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['DICT', 'DOJ Cybercrime', 'NBI Cybercrime', 'NPC'],
                datasets: [{
                    label: 'Active Cases / Projects',
                    data: [45, 120, 180, 85],
                    backgroundColor: ['#0d6efd', '#dc3545', '#ffc107', '#198754'],
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                }
            }
        });

        // Cybercrime Cases by Type - Pie Chart
        const ctxCyber = document.getElementById('cybercrimeChart').getContext('2d');
        let cyberChart = new Chart(ctxCyber, {
            type: 'pie',
            data: {
                labels: ['Online Fraud', 'Identity Theft', 'Cyberbullying', 'Hacking', 'Others'],
                datasets: [{
                    data: [450, 320, 150, 200, 125],
                    backgroundColor: [
                        '#dc3545',
                        '#fd7e14',
                        '#ffc107',
                        '#20c997',
                        '#6c757d'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                    }
                }
            }
        });

        // Privacy Complaint Statistics - Bar Chart
        const ctxPrivacy = document.getElementById('privacyChart').getContext('2d');
        let privacyChart = new Chart(ctxPrivacy, {
            type: 'bar',
            data: {
                labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                datasets: [{
                    label: 'Data Breaches',
                    data: [120, 150, 100, 90],
                    backgroundColor: '#0d6efd',
                    borderRadius: 4
                }, {
                    label: 'Unauthorized Access',
                    data: [80, 110, 70, 60],
                    backgroundColor: '#198754',
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                    }
                }
            }
        });

        // Interactive element: Apply filters
        const applyFiltersBtn = document.getElementById('applyFiltersBtn');
        if(applyFiltersBtn) {
            applyFiltersBtn.addEventListener('click', function() {
                const btn = this;
                const originalText = btn.innerText;
                btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Loading...';
                btn.disabled = true;
                
                // Simulate data fetching and chart updating
                setTimeout(() => {
                    // Update Agency data
                    agencyChart.data.datasets[0].data = [
                        Math.floor(Math.random() * 200),
                        Math.floor(Math.random() * 300),
                        Math.floor(Math.random() * 300),
                        Math.floor(Math.random() * 200)
                    ];
                    agencyChart.update();

                    // Update Cybercrime data randomly to simulate filter
                    cyberChart.data.datasets[0].data = [
                        Math.floor(Math.random() * 500),
                        Math.floor(Math.random() * 400),
                        Math.floor(Math.random() * 200),
                        Math.floor(Math.random() * 300),
                        Math.floor(Math.random() * 200)
                    ];
                    cyberChart.update();

                    // Update Privacy data randomly to simulate filter
                    privacyChart.data.datasets[0].data = [
                        Math.floor(Math.random() * 200),
                        Math.floor(Math.random() * 200),
                        Math.floor(Math.random() * 200),
                        Math.floor(Math.random() * 200)
                    ];
                    privacyChart.data.datasets[1].data = [
                        Math.floor(Math.random() * 150),
                        Math.floor(Math.random() * 150),
                        Math.floor(Math.random() * 150),
                        Math.floor(Math.random() * 150)
                    ];
                    privacyChart.update();

                    btn.innerText = originalText;
                    btn.disabled = false;
                }, 800);
            });
        }
    }
    
    // Interactive progress bars - add tooltip and hover effect
    const progressBars = document.querySelectorAll('.progress');
    progressBars.forEach(bar => {
        bar.addEventListener('mouseenter', function() {
            this.style.opacity = '0.8';
            this.style.transform = 'scale(1.01)';
            this.style.transition = 'all 0.2s';
        });
        bar.addEventListener('mouseleave', function() {
            this.style.opacity = '1';
            this.style.transform = 'scale(1)';
        });
    });

    // Map Interaction Logic
    const mapData = {
        'DICT': {
            title: 'DICT Headquarters',
            src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3860.0339908863266!2d121.05658607590432!3d14.654032175765798!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397b76f57890b0d%3A0xebc95e1eb7ba83dd!2sDepartment%20of%20Information%20and%20Communications%20Technology%20(DICT)!5e0!3m2!1sen!2sph!4v1714000000000!5m2!1sen!2sph',
            address: '<i class="bi bi-geo-alt-fill text-danger me-1"></i> DICT Building, C.P. Garcia Avenue, Diliman, Quezon City, 1101 Metro Manila, Philippines'
        },
        'NPC': {
            title: 'NPC Headquarters',
            src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.9442085732296!2d120.978252!3d14.545163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397cbf316e257e1%3A0xe5ebd87fcf9ed2fe!2sNational%20Privacy%20Commission!5e0!3m2!1sen!2sph!4v1714000000000!5m2!1sen!2sph',
            address: '<i class="bi bi-geo-alt-fill text-danger me-1"></i> 5th Floor Delegation Building, PICC Complex, Roxas Boulevard, Pasay City'
        },
        'DOJ': {
            title: 'DOJ Cybercrime Office',
            src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.3506161962316!2d120.9841804!3d14.5790479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397ca2de8a313b3%3A0xe8d0f1db21213327!2sDepartment%20of%20Justice!5e0!3m2!1sen!2sph!4v1714000000000!5m2!1sen!2sph',
            address: '<i class="bi bi-geo-alt-fill text-danger me-1"></i> DOJ Main Building, Padre Faura Street, Ermita, Manila'
        }
    };

    const contactRows = document.querySelectorAll('.agency-contact-row');
    const mapTitle = document.getElementById('mapTitle');
    const mapFrame = document.getElementById('mapFrame');
    const mapAddress = document.getElementById('mapAddress');

    if (contactRows.length > 0 && mapTitle && mapFrame && mapAddress) {
        contactRows.forEach(row => {
            row.addEventListener('click', function() {
                // Highlight row
                contactRows.forEach(r => r.classList.remove('table-active'));
                this.classList.add('table-active');

                // Update map data
                const agency = this.getAttribute('data-agency');
                const data = mapData[agency];

                if (data) {
                    mapTitle.innerText = data.title;
                    mapFrame.src = data.src;
                    mapAddress.innerHTML = data.address;
                }
            });
        });
    }
});

// Authentication logic
function login() {
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if (u === "admin" && p === "1234") {
        localStorage.setItem("auth", "true");
        window.location = "dashboard.html";
    } else {
        document.getElementById("error").innerText = "Invalid credentials. Try admin / 1234";
        document.getElementById("error").style.color = "#ff4d4d";
    }
}

function checkAuth() {
    if (localStorage.getItem("auth") !== "true") {
        window.location = "index.html";
    }
    loadChart();
}

function logout() {
    localStorage.removeItem("auth");
    window.location = "index.html";
}

// Aesthetic Chart Logic
function loadChart() {
    let ctx = document.getElementById('myChart');
    if (!ctx) return;

    const chartCtx = ctx.getContext('2d');
    
    // Create a beautiful blue gradient
    let gradient = chartCtx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(0, 198, 255, 0.4)');
    gradient.addColorStop(1, 'rgba(0, 198, 255, 0)');

    new Chart(chartCtx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'User Engagement',
                data: [15, 25, 18, 40, 35, 60, 55],
                borderColor: '#00c6ff',
                backgroundColor: gradient,
                borderWidth: 3,
                fill: true,
                tension: 0.4, // This creates the smooth wave effect
                pointBackgroundColor: '#00c6ff',
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false } // Cleaner look without legend
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: 'rgba(255, 255, 255, 0.6)' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: 'rgba(255, 255, 255, 0.6)' }
                }
            }
        }
    });
}
console.log("Portfolio loaded");

document.addEventListener("DOMContentLoaded", () => {
    console.log("UX portfolio loaded");

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute("href")).scrollIntoView({
                behavior: "smooth"
            });
        });
    });
});

function drawAbstractTriangles() {
    const svg = document.getElementById('abstract-bg');
    if (!svg) return;

    const width = svg.clientWidth || 800;
    const height = svg.clientHeight || 260;

    svg.innerHTML = '';

    const numLines = 4;

    for (let i = 0; i < numLines; i++) {
        const x1 = Math.random() * width * 0.7;
        const y1 = Math.random() * height * 0.7;
        const x2 = Math.random() * width * 0.7;
        const y2 = Math.random() * height * 0.7;
        const x3 = Math.random() * width * 0.7;
        const y3 = Math.random() * height * 0.7;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} Z`);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', '#121211ff');
        path.setAttribute('stroke-width', '2.2');

        svg.appendChild(path);
    }
}

function drawProjectsBackground() {
    const svg = document.getElementById('projects-abstract-bg');
    if (!svg) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.innerHTML = '';

    const numLines = 4;

    for (let i = 0; i < numLines; i++) {
        const x1 = Math.random() * width;
        const y1 = Math.random() * height;
        const x2 = Math.random() * width;
        const y2 = Math.random() * height;
        const x3 = Math.random() * width;
        const y3 = Math.random() * height;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} Z`);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', '#121211ff');
        path.setAttribute('stroke-width', '1');

        svg.appendChild(path);
    }
}

drawAbstractTriangles();
drawProjectsBackground();

window.addEventListener('resize', () => {
    drawAbstractTriangles();
    drawProjectsBackground();
});

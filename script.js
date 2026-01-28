const svg = document.getElementById("svgCanvas");
const undoBtn = document.getElementById("undoBtn");
const countText = document.getElementById("count");

let circles = [];

svg.addEventListener("click", function (event) {
    const rect = svg.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    const circle = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "circle"
    );
    circle.setAttribute("cx", x);
    circle.setAttribute("cy", y);
    circle.setAttribute("r", 2);
    circle.setAttribute("fill", "#0b2258");
    svg.appendChild(circle);
    circles.push(circle);
    countText.textContent = circles.length;
});
undoBtn.addEventListener("click", function () {
    if (circles.length > 0) {
        const lastCircle = circles.pop();
        svg.removeChild(lastCircle);
        countText.textContent = circles.length;
    }
});

// ================= Splash Screen =================
window.addEventListener("load", () => {
    const splash = document.getElementById("splash");
    setTimeout(() => {
        splash.classList.add("hide");
    }, 2000);

    // Animate skills immediately when page loads
    animateSkills();
});

// ================= Skill Progress Animation =================
const skillBars = document.querySelectorAll(".skill-progress");
const skillPercentages = document.querySelectorAll(".skill-percentage");

function animateSkills() {
    skillBars.forEach((bar, index) => {
        const value = bar.getAttribute("data-progress");
        bar.style.width = value + "%";
        skillPercentages[index].textContent = value + "%";
    });
}

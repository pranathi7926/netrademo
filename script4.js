
// Get the theme button
const themeButton = document.getElementById("theme-toggle");

// Function to change the theme
function toggleTheme() {

    // Get current theme
    const currentTheme = document.documentElement.getAttribute("data-theme");

    // Switch theme
    if (currentTheme === "dark") {

        document.documentElement.setAttribute("data-theme", "light");

        themeButton.innerHTML = "🌙 Dark Mode";

    } else {

        document.documentElement.setAttribute("data-theme", "dark");

        themeButton.innerHTML = "☀️ Light Mode";

    }

}

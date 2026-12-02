
alert("Welcome to my Personal Portfolio!");

function showMessage() {
    alert("Thank you for visiting my website!");
}
function toggleTheme() {
    document.body.classList.toggle("light-mode");

    const button = document.getElementById("themeButton");

    if (document.body.classList.contains("light-mode")) {
        button.textContent = "Switch to Dark Mode";
    } else {
        button.textContent = "Switch to Light Mode";
    }
}


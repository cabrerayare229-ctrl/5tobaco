function linkInput(inputId, displayId) {
    const input = document.getElementById(inputId);
    const display = document.getElementById(displayId);

    input.addEventListener("input", () => {
        display.textContent = input.value;
    });
}

linkInput("nameInput", "displayName");
linkInput("jobInput", "displayJob");
linkInput("emailInput", "displayEmail");
linkInput("phoneInput", "displayPhone");
linkInput("aboutInput", "displayAbout");


// 🎨 Cambio de color
const colorPicker = document.getElementById("colorPicker");
const cv = document.getElementById("cv");

colorPicker.addEventListener("input", () => {
    cv.style.borderTop = "10px solid " + colorPicker.value;
});


// 🌙 Modo oscuro
const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
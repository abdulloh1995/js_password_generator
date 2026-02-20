const btnElement = document.querySelector(".btn");
const inputElement = document.querySelector(".input");
const alertContainer = document.querySelector(".alert-container");
const copyIcon = document.querySelector(".fa-copy");
const slider = document.querySelector(".slider");
const lengthValue = document.getElementById("length-value");
slider.addEventListener("input", () => {
  lengthValue.textContent = slider.value;
});

btnElement.addEventListener("click", () => {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
  let password = "";
  for (let i = 0; i < slider.value; i++) {
    password += characters.charAt(
      Math.floor(Math.random() * characters.length),
    );
  }
  inputElement.value = password;
});

copyIcon.addEventListener("click", () => {
  if (inputElement.value) {
    navigator.clipboard.writeText(inputElement.value).then(() => {
      alertContainer.classList.add("active");
      setTimeout(() => {
        alertContainer.classList.remove("active");
      }, 2000);
    });
  }
});

import { setValidation, avatarValidation } from "./validate.js";

const app = document.querySelector(".app");
const ticketForm = document.querySelector("#ticket-form");
const formView = document.querySelector(".form-view");
const ticketView = document.querySelector(".ticket-view");

const avatarInput = ticketForm.querySelector("#avatar");
const avatarCard = document.querySelector(".upload-card");
const nameInput = ticketForm.querySelector("#full-name");
const emailInput = ticketForm.querySelector("#email");
const gitUsernameInput = ticketForm.querySelector("#github");

const ticketNameTitle = document.querySelector("[data-ticket-name-title]");
const ticketEmail = document.querySelector("[data-ticket-email]");
const ticketAvatar = document.querySelector("[data-ticket-avatar]");
const ticketNameCard = document.querySelector("[data-ticket-name-card]");
const ticketGithub = document.querySelector("[data-ticket-github]");
const ticketSerial = document.querySelector("[data-ticket-serial]");

function generateSerial() {
  const serial = Math.floor(Math.random() * 100000);
  return `#${serial.toString().padStart(5, "0")}`;
}

function submitListener() {
  ticketForm.addEventListener("submit", (event) => {
    event.preventDefault();
    ticketForm.classList.add("is-submitted");
    avatarCard.classList.remove("upload-card--invalid");

    const textArray = [nameInput, emailInput, gitUsernameInput];
    const isTextValid = setValidation(textArray);
    if (!isTextValid) {
      ticketForm.reportValidity();
      return;
    }

    const isAvatarValid = avatarValidation(avatarInput);
    if (!isAvatarValid) {
      avatarCard.classList.add("upload-card--invalid");
      avatarInput.reportValidity();
      return;
    }

    const formData = {
      nameInput: nameInput.value.trim(),
      emailInput: emailInput.value.trim(),
      gitUsernameInput: gitUsernameInput.value.trim(),
    };

    ticketNameTitle.textContent = formData.nameInput;
    ticketEmail.textContent = formData.emailInput;
    ticketGithub.textContent = formData.gitUsernameInput;
    ticketNameCard.textContent = formData.nameInput;
    formView.classList.add("form-view--hidden");
    ticketView.classList.add("ticket-view--visible");
    app.classList.add("app--ticket");

    if (avatarInput.files[0]) {
      const avatarFile = avatarInput.files[0];
      const avatarUrl = URL.createObjectURL(avatarFile);
      ticketAvatar.src = avatarUrl;
      ticketAvatar.alt = `Avatar de ${formData.nameInput}`;
    }

    ticketSerial.textContent = generateSerial();
  });
}

submitListener();

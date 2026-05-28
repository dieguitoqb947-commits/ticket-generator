export function setValidation(listInputs) {
  let isValid = true;
  listInputs.forEach((input) => {
    errorMessages(input);
    if (!input.validity.valid) {
      isValid = false;
    }
  });
  return isValid;
}

export function avatarValidation(input) {
  const file = input.files[0];
  if (!file) {
    input.setCustomValidity("Please add an avatar image.");
    return false;
  }

  if (file.type !== "image/jpeg" && file.type !== "image/png") {
    input.setCustomValidity("Please upload a JPG or PNG image.");
    return false;
  }

  if (file.size > 500 * 1024) {
    input.setCustomValidity("Image must be 500 KB or smaller.");
    return false;
  }

  input.setCustomValidity("");
  return true;
}

function errorMessages(input) {
  if (input.validity.valueMissing) {
    input.setCustomValidity("Please fill out this field.");
  } else if (input.type === "email" && input.validity.typeMismatch) {
    input.setCustomValidity("Please enter a valid email address.");
  } else {
    input.setCustomValidity("");
  }
}

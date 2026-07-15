const form = document.querySelector("form");
const popUp = document.querySelector(".pop");

// FUNCTION FOR CHECKING THE VALID
function validatForm(current) {
  const errorMessage =
    current.type === "radio"
      ? current.closest("fieldset").querySelector(".error-message")
      : current.parentElement.querySelector(".error-message");

  if (!current.validity.valid) {
    errorMessage.textContent =
      current.dataset.error || "This field is required";
    return false;
  } else {
    errorMessage.textContent = "";
    return true;
  }
}

form.querySelectorAll("input, textarea").forEach((input) => {
  input.addEventListener("blur", () => {
    validatForm(input);
  });
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  const fields = form.querySelectorAll("input, textarea");

  fields.forEach((current) => {
    console.log(`Checking ${current.name}`);

    const validField = validatForm(current);
    popUp.style.display = "block";

    if (!validField) {
      isValid = false;
      popUp.style.display = "none";
    }
  });
  if (isValid) {
    form.reset();
  } else {
    form.querySelector("invalid").focus();
  }
});

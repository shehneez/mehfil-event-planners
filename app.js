const buttons = document.querySelectorAll(".book-btn");
const message = document.getElementById("booking-message");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const packageName = button.dataset.package;
    message.textContent =
      "You selected the " +
      packageName +
      " package. The booking steps will be added in Task 2.";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const takenSlots = {
  "2026-12-20": ["10:00 AM", "02:00 PM"],
  "2026-12-25": ["10:00 AM", "02:00 PM", "06:00 PM"],
  "2026-12-27": ["06:00 PM"],
};

const booking = {
  package: "",
  date: "",
  slot: "",
  name: "",
  phone: "",
  email: "",
  guests: "",
};

const bookingSection = document.getElementById("booking");
const stepLabel = document.getElementById("step-label");
const progressBar = document.getElementById("progress-bar");
const stepBoxes = document.querySelectorAll(".step");
const stepNames = [
  "Step 1 of 3: Choose a package",
  "Step 2 of 3: Choose a date and time",
  "Step 3 of 3: Your details",
];

const radios = document.querySelectorAll('input[name="package"]');
const packageError = document.getElementById("package-error");

const dateInput = document.getElementById("event-date");
const dateNote = document.getElementById("date-note");
const slotButtons = document.querySelectorAll(".slot-btn");
const slotError = document.getElementById("slot-error");

const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const guestsInput = document.getElementById("guests");
const nameError = document.getElementById("name-error");
const phoneError = document.getElementById("phone-error");
const emailError = document.getElementById("email-error");
const guestsError = document.getElementById("guests-error");
const finalMessage = document.getElementById("final-message");

function showStep(number) {
  for (let i = 0; i < stepBoxes.length; i++) {
    stepBoxes[i].classList.remove("active");
  }
  stepBoxes[number - 1].classList.add("active");
  stepLabel.textContent = stepNames[number - 1];
  progressBar.style.width = (number / 3) * 100 + "%";
}

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    booking.package = button.dataset.package;

    radios.forEach(function (radio) {
      radio.checked = radio.value === booking.package;
    });

    packageError.textContent = "";
    bookingSection.classList.add("show");
    showStep(1);
    message.textContent =
      "You selected the " +
      booking.package +
      " package. Please follow the booking steps below.";
    bookingSection.scrollIntoView();
  });
});

radios.forEach(function (radio) {
  radio.addEventListener("change", function () {
    booking.package = radio.value;
    packageError.textContent = "";
  });
});

document.getElementById("step1-next").addEventListener("click", function () {
  if (booking.package === "") {
    packageError.textContent = "Please choose a package to continue.";
  } else {
    showStep(2);
  }
});

dateInput.min = new Date().toISOString().split("T")[0];

dateInput.addEventListener("change", function () {
  booking.date = dateInput.value;
  booking.slot = "";
  slotError.textContent = "";
  dateNote.textContent = "";

  const taken = takenSlots[booking.date] || [];

  slotButtons.forEach(function (button) {
    const slot = button.dataset.slot;
    button.classList.remove("selected");
    button.textContent = slot;

    if (booking.date === "") {
      button.disabled = true;
    } else if (taken.includes(slot)) {
      button.disabled = true;
      button.textContent = slot + " (taken)";
    } else {
      button.disabled = false;
    }
  });

  if (taken.length === slotButtons.length) {
    dateNote.textContent =
      "Sorry, this date is fully booked. Please choose another date.";
  }
});

slotButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    booking.slot = button.dataset.slot;
    slotError.textContent = "";

    slotButtons.forEach(function (other) {
      other.classList.remove("selected");
    });
    button.classList.add("selected");
  });
});

document.getElementById("step2-back").addEventListener("click", function () {
  showStep(1);
});

document.getElementById("step2-next").addEventListener("click", function () {
  const taken = takenSlots[booking.date] || [];

  if (booking.date === "") {
    slotError.textContent = "Please choose a date.";
  } else if (taken.length === slotButtons.length) {
    slotError.textContent =
      "This date is fully booked. Please choose another date.";
  } else if (booking.slot === "") {
    slotError.textContent = "Please choose a time slot.";
  } else {
    slotError.textContent = "";
    showStep(3);
  }
});

function checkName() {
  const value = nameInput.value.trim();
  if (value === "") {
    nameError.textContent = "Name is required.";
    return false;
  }
  if (value.length < 3) {
    nameError.textContent = "Name must be at least 3 characters.";
    return false;
  }
  nameError.textContent = "";
  return true;
}

function checkPhone() {
  const value = phoneInput.value.trim();
  const phonePattern = /^03[0-9]{9}$/;
  if (value === "") {
    phoneError.textContent = "Phone number is required.";
    return false;
  }
  if (!phonePattern.test(value)) {
    phoneError.textContent =
      "Phone must be 11 digits and start with 03 (e.g. 03001234567).";
    return false;
  }
  phoneError.textContent = "";
  return true;
}

function checkEmail() {
  const value = emailInput.value.trim();
  if (value === "") {
    emailError.textContent = "Email is required.";
    return false;
  }
  if (value.length < 5 || !value.includes("@") || !value.includes(".")) {
    emailError.textContent =
      "Please enter a valid email (e.g. name@example.com).";
    return false;
  }
  emailError.textContent = "";
  return true;
}

function checkGuests() {
  const value = guestsInput.value.trim();
  const number = Number(value);
  if (value === "") {
    guestsError.textContent = "Number of guests is required.";
    return false;
  }
  if (isNaN(number) || number < 10 || number > 1000) {
    guestsError.textContent = "Guests must be between 10 and 1000.";
    return false;
  }
  guestsError.textContent = "";
  return true;
}

nameInput.addEventListener("input", checkName);
phoneInput.addEventListener("input", checkPhone);
emailInput.addEventListener("input", checkEmail);
guestsInput.addEventListener("input", checkGuests);

document.getElementById("step3-back").addEventListener("click", function () {
  finalMessage.textContent = "";
  showStep(2);
});

document.getElementById("step3-next").addEventListener("click", function () {
  const nameOk = checkName();
  const phoneOk = checkPhone();
  const emailOk = checkEmail();
  const guestsOk = checkGuests();

  if (nameOk && phoneOk && emailOk && guestsOk) {
    booking.name = nameInput.value.trim();
    booking.phone = phoneInput.value.trim();
    booking.email = emailInput.value.trim();
    booking.guests = guestsInput.value;

    finalMessage.textContent =
      "Thank you, " +
      booking.name +
      "! Your details are saved for the " +
      booking.package +
      " package on " +
      booking.date +
      " at " +
      booking.slot +
      ". The confirmation summary will be added in Task 3.";
  } else {
    finalMessage.textContent = "";
  }
});

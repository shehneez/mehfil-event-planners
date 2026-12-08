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

const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

// Add click handling for every calculator button.
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    // Clear the display when the user clicks the clear button.
    if (value === "C") {
      display.value = "";
      return;
    }

    // Calculate the result when the equal button is clicked.
    if (value === "=") {
      try {
        if (display.value.trim() === "") {
          return;
        }

        display.value = eval(display.value);
      } catch (error) {
        display.value = "Error";
      }
      return;
    }

    // Reset after an error before typing a new expression.
    if (display.value === "Error") {
      display.value = "";
    }

    // Append the clicked value to the display.
    display.value += value;
  });
});

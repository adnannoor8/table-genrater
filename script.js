let num = parseInt(prompt("Kaunsa table chahiye?"));
    let till = parseInt(prompt("Kitne tak chahiye?"));

    let output = document.getElementById("output");

    if (isNaN(num) || isNaN(till) || till <= 0) {
      output.textContent = "Invalid input.";
    } else {
      let result = "";
      for (let i = 1; i <= till; i++) {
        result += num + " x " + i + " = " + (num * i) + "\n";
      }
      output.textContent = result;
    }
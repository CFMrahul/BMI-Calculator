const form = document.querySelector("form");

// events
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // select HTML elements
  const height = parseInt(document.querySelector("#height").value);
  const weight = parseInt(document.querySelector("#weight").value);
  const result = document.querySelector("#results");
  const under = document.querySelector("#under");
  const normal = document.querySelector("#normal");
  const over = document.querySelector("#over");

  // reset color
  under.style.color = "";
  normal.style.color = "";
  over.style.color = "";

  // calculation
  if (height === "" || height < 0 || isNaN(height)) {
    result.innerHTML = `please give a valid height ${height}`;
  } else if (weight === "" || weight < 0 || isNaN(weight)) {
    result.innerHTML = `please give a valid weight ${weight}`;
  } else {
    const bmi = Number((weight / ((height * height) / 10000)).toFixed(2));
    // show result is
    result.innerHTML = `Result :  <span>${bmi}</span>`;
    if (bmi < 18.6) {
      under.style.color = "blue";
    } else if (bmi >= 18.6 && bmi <= 24.9) {
      normal.style.color = "green";
    } else {
      over.style.color = "red";
    }
  }
});

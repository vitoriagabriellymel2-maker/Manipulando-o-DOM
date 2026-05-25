const caixa = document.getElementById("caixa-magica");
let tamanho = 300;

document.addEventListener("keydown", function(event) {
  
  caixa.textContent = event.key;

  if (event.key.toLowerCase() === "r") {
    caixa.style.backgroundColor = "red";
  }

  if (event.key.toLowerCase() === "b") {
    caixa.style.backgroundColor = "blue";
  }

  if (event.key.toLowerCase() === "g") {
    caixa.style.backgroundColor = "green";
  }

  if (event.key === "Enter") {
    tamanho += 50;
    caixa.style.width = tamanho + "px";
    caixa.style.height = tamanho + "px";
  }

  if (event.key === "Shift") {
    if (tamanho > 100) {
      tamanho -= 50;
      caixa.style.width = tamanho + "px";
      caixa.style.height = tamanho + "px";
    }
  }

  if (event.key === "Backspace") {
    caixa.textContent = "";
  }

  setTimeout(() => {
    caixa.textContent = "";
  }, 1000);
});

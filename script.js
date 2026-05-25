const caixa = document.getElementById("caixa-magica");
let tamanho = 300;

document.addEventListener("keydown", function(event) {
  
  // mostra a última tecla pressionada
  caixa.textContent = event.key;

  // muda as cores
  if (event.key.toLowerCase() === "r") {
    caixa.style.backgroundColor = "red";
  }

  if (event.key.toLowerCase() === "b") {
    caixa.style.backgroundColor = "blue";
  }

  if (event.key.toLowerCase() === "g") {
    caixa.style.backgroundColor = "green";
  }

  // aumenta com Enter
  if (event.key === "Enter") {
    tamanho += 50;
    caixa.style.width = tamanho + "px";
    caixa.style.height = tamanho + "px";
  }

  // diminui com Shift
  if (event.key === "Shift") {
    if (tamanho > 100) {
      tamanho -= 50;
      caixa.style.width = tamanho + "px";
      caixa.style.height = tamanho + "px";
    }
  }

  // apaga com Backspace
  if (event.key === "Backspace") {
    caixa.textContent = "";
  }

  // qualquer tecla deixa em branco depois
  setTimeout(() => {
    caixa.textContent = "";
  }, 1000);
});
function generaCampo() {
  const n = 8;
  const campo = [];

  for (let r = 0; r < n; r++) {
    campo[r] = [];
    for (let c = 0; c < n; c++) {
      campo[r][c] = Math.floor(Math.random() * 2);
    }
  }

  let stabilizzato = true;
  let prevCount = contaUno(campo[0]);

  for (let r = 1; r < n; r++) {
    const count = contaUno(campo[r]);
    if (count !== prevCount) {
      stabilizzato = false;
      break;
    }
  }

  mostra(campo, stabilizzato);
}

function contaUno(riga) {
  let s = 0;
  for (let i = 0; i < riga.length; i++) {
    if (riga[i] === 1) s++;
  }
  return s;
}

function mostra(campo, ok) {
  let html = "<b>Campo:</b><br>";
  for (let r = 0; r < campo.length; r++) {
    html += campo[r].join(" ") + "<br>";
  }
  html += "<br><b>Stato:</b> " + (ok ? "stabilizzato" : "NON stabilizzato");
  document.getElementById("output").innerHTML = html;
}

document.getElementById("genera").addEventListener("click", generaCampo);

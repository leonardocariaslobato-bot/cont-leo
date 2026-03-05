let saldo = 0;
let gastos = [];

window.onload = function() {
  if (localStorage.getItem("saldo")) {
    saldo = parseFloat(localStorage.getItem("saldo"));
  }
  if (localStorage.getItem("gastos")) {
    gastos = JSON.parse(localStorage.getItem("gastos"));
  }
  atualizarSaldo();
  atualizarHistorico();
}

function definirSaldo() {
  saldo = parseFloat(document.getElementById("saldoInicial").value);
  salvarDados();
  atualizarSaldo();
}

function registrarGasto() {
  let gasto = parseFloat(document.getElementById("gasto").value);
  let categoria = document.getElementById("categoria").value;

  if (!isNaN(gasto) && gasto > 0) {
    saldo -= gasto;
    gastos.push({valor: gasto, categoria: categoria});
    salvarDados();
    atualizarSaldo();
    atualizarHistorico();
  }
  document.getElementById("gasto").value = "";
}

function atualizarSaldo() {
  document.getElementById("saldoAtual").textContent =
    "Saldo atual: R$ " + saldo.toFixed(2);
}

function atualizarHistorico() {
  let lista = document.getElementById("historico");
  lista.innerHTML = "";
  let filtro = document.getElementById("filtro").value;

  gastos.forEach((g, i) => {
    if (filtro === "Todos" || g.categoria === filtro) {
      let li = document.createElement("li");
      li.textContent = "Gasto " + (i+1) + ": R$ " + g.valor.toFixed(2) + " (" + g.categoria + ")";
      lista.appendChild(li);
    }
  });
}

function salvarDados() {
  localStorage.setItem("saldo", saldo);
  localStorage.setItem("gastos", JSON.stringify(gastos));
}

function resetarDados() {
  saldo = 0;
  gastos = [];
  localStorage.removeItem("saldo");
  localStorage.removeItem("gastos");
  atualizarSaldo();
  atualizarHistorico();
  alert("Dados resetados! Novo mês iniciado.");
}

function exportarDados() {
  let conteudo = "Saldo atual: R$ " + saldo.toFixed(2) + "\n\n";
  conteudo += "Histórico de gastos:\n";

  gastos.forEach((g, i) => {
    conteudo += "Gasto " + (i+1) + ": R$ " + g.valor.toFixed(2) + " (" + g.categoria + ")\n";
  });

  let blob = new Blob([conteudo], { type: "text/plain;charset=utf-8" });
  let link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "controle_despesas.txt";
  link.click();
}

function sairDoApp() {
  salvarDados();
  alert("Seus dados foram salvos com sucesso!");
  window.location.href = "https://www.google.com"; 
}
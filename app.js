// Grupo 8 - Logaritmo
function calcularLogaritmo() {
  const num  = parseFloat(document.getElementById("log_num").value);
  const base = parseFloat(document.getElementById("log_base").value);
  const resultado = logaritmo(num, base);
  document.getElementById("log_resultado").innerText = "Resultado: " + resultado;
}
// funciones/logaritmo.js
// Grupo 8 - Gilberto_Rodríguez_Est1


function logaritmo(num, base) {
  if (num <= 0 || base <= 0 || base === 1) {
    return "Error: valores inválidos";
  }
  return Math.log(num) / Math.log(base);
}
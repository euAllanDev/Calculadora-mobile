// utils/calculate.js
export function calculate(a, operator, b) {
  const num1 = parseFloat(a);
  const num2 = parseFloat(b);

  switch (operator) {
    case '+':  return (num1 + num2).toString();
    case '-':  return (num1 - num2).toString();
    case '×':  return (num1 * num2).toString(); // ← símbolo × Unicode, não *
    case '÷':  return num2 !== 0
                 ? (num1 / num2).toString()
                 : 'Erro';
    default:   return b;
  }
}
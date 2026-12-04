// Operações suportadas: adição (+), subtração (-), multiplicação (*), divisão (/), módulo (%), exponenciação (**) e raiz quadrada (sqrt).
function modulo(a, b) {
  if (b === 0) {
    throw new Error("Não é possível calcular o módulo com divisor zero.");
  }

  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error("Não é possível calcular a raiz quadrada de um número negativo.");
  }

  return Math.sqrt(n);
}

function divide(a, b) {
  if (b === 0) {
    throw new Error("Não é possível dividir por zero.");
  }

  return a / b;
}

const operations = {
  "+": (first, second) => first + second,
  add: (first, second) => first + second,
  addition: (first, second) => first + second,
  "-": (first, second) => first - second,
  subtract: (first, second) => first - second,
  subtraction: (first, second) => first - second,
  "*": (first, second) => first * second,
  multiply: (first, second) => first * second,
  multiplication: (first, second) => first * second,
  "/": divide,
  divide,
  division: divide,
  "%": modulo,
  mod: modulo,
  modulo,
  "**": power,
  power,
  exponentiation: power,
  sqrt: squareRoot,
  squareroot: squareRoot,
  "square-root": squareRoot,
};

const unaryOperations = new Set(["sqrt", "squareroot", "square-root"]);

function calculate(first, operator, second) {
  const normalizedOperator = operator.toLowerCase();
  const operation = operations[normalizedOperator];

  if (!Object.hasOwn(operations, normalizedOperator)) {
    throw new Error(`Operação inválida: ${operator}. Use +, -, *, /, %, **, power ou sqrt.`);
  }

  return operation(first, second);
}

function main(args) {
  const firstArgument = args[0]?.toLowerCase();

  if (args.length === 2 && unaryOperations.has(firstArgument)) {
    const operand = Number(args[1]);

    if (!Number.isFinite(operand)) {
      throw new Error("O operando deve ser um número válido.");
    }

    console.log(calculate(operand, firstArgument));
    return;
  }

  if (args.length !== 3) {
    throw new Error("Uso: node src/calculator.js <número> <operação> <número> ou node src/calculator.js sqrt <número>");
  }

  const [firstInput, operator, secondInput] = args;
  const first = Number(firstInput);
  const second = Number(secondInput);

  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    throw new Error("Os operandos devem ser números válidos.");
  }

  console.log(calculate(first, operator, second));
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { calculate, modulo, power, squareRoot };

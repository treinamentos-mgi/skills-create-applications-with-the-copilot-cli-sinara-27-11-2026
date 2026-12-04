// Operações suportadas: adição (+), subtração (-), multiplicação (*) e divisão (/).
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
  "/": (first, second) => first / second,
  divide: (first, second) => first / second,
  division: (first, second) => first / second,
};

function calculate(first, operator, second) {
  const normalizedOperator = operator.toLowerCase();
  const operation = operations[normalizedOperator];

  if (!Object.hasOwn(operations, normalizedOperator)) {
    throw new Error(`Operação inválida: ${operator}. Use +, -, * ou /.`);
  }
  if (normalizedOperator === "/" || normalizedOperator === "divide" || normalizedOperator === "division") {
    if (second === 0) {
      throw new Error("Não é possível dividir por zero.");
    }
  }

  return operation(first, second);
}

function main(args) {
  if (args.length !== 3) {
    throw new Error("Uso: node src/calculator.js <número> <operação> <número>");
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

module.exports = { calculate };

const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const test = require("node:test");
const { calculate } = require("../calculator.js");

const calculatorPath = path.join(__dirname, "..", "calculator.js");

function runCalculator(...args) {
  return spawnSync(process.execPath, [calculatorPath, ...args], {
    encoding: "utf8",
  });
}

test("calculates the examples shown in the image", () => {
  const examples = [
    { args: ["2", "+", "3"], result: "5" },
    { args: ["10", "-", "4"], result: "6" },
    { args: ["45", "*", "2"], result: "90" },
    { args: ["20", "/", "5"], result: "4" },
  ];

  for (const { args, result } of examples) {
    const execution = runCalculator(...args);
    assert.equal(execution.status, 0, execution.stderr);
    assert.equal(execution.stdout.trim(), result);
  }
});

test("calculates using operation names and aliases", () => {
  const cases = [
    [2, "add", 3, 5],
    [2, "addition", 3, 5],
    [10, "subtract", 4, 6],
    [10, "subtraction", 4, 6],
    [45, "multiply", 2, 90],
    [45, "multiplication", 2, 90],
    [20, "divide", 5, 4],
    [20, "division", 5, 4],
  ];

  for (const [first, operation, second, expected] of cases) {
    assert.equal(calculate(first, operation, second), expected);
  }
});

test("supports negative and fractional operands", () => {
  assert.equal(calculate(-2.5, "+", 1), -1.5);
  assert.equal(calculate(-2.5, "-", 1), -3.5);
  assert.equal(calculate(-2.5, "*", 2), -5);
  assert.equal(calculate(-2.5, "/", 2), -1.25);
  assert.equal(calculate(0, "*", 5), 0);
});

test("rejects division by zero for every division operator", () => {
  for (const operation of ["/", "divide", "division"]) {
    assert.throws(
      () => calculate(1, operation, 0),
      { message: "Não é possível dividir por zero." },
    );
  }
});

test("rejects unsupported operations", () => {
  assert.throws(() => calculate(1, "power", 2), /Operação inválida/);
  assert.throws(() => calculate(1, "toString", 2), /Operação inválida/);
});

test("CLI reports usage when the operands are missing", () => {
  const execution = runCalculator("2", "+");
  assert.equal(execution.status, 1);
  assert.match(execution.stderr, /Uso:/);
});

test("CLI rejects non-numeric operands", () => {
  const execution = runCalculator("two", "+", "3");
  assert.equal(execution.status, 1);
  assert.match(execution.stderr, /operandos devem ser números válidos/);
});

test("CLI reports division by zero", () => {
  const execution = runCalculator("20", "/", "0");
  assert.equal(execution.status, 1);
  assert.match(execution.stderr, /Não é possível dividir por zero/);
});

test("CLI rejects unsupported operations", () => {
  const execution = runCalculator("2", "^", "3");
  assert.equal(execution.status, 1);
  assert.match(execution.stderr, /Operação inválida/);
});

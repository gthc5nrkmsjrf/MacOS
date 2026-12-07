const OPERATORS = {
  '+': { precedence: 1 },
  '-': { precedence: 1 },
  '*': { precedence: 2 },
  '/': { precedence: 2 },
  '^': { precedence: 4, right: true },
  'u-': { precedence: 3 },
};

export function prettify(expression) {
  return String(expression)
    .replace(/\*/g, '×')
    .replace(/\//g, '÷')
    .replace(/-/g, '−');
}

export function formatNumber(value) {
  if (value === null || value === undefined || Number.isNaN(value) || !Number.isFinite(value)) {
    return 'Not a number';
  }
  const rounded = Number(value.toPrecision(12));
  if (Math.abs(rounded) >= 1e12 || (Math.abs(rounded) < 1e-9 && rounded !== 0)) {
    return rounded.toExponential(6).replace('e+', 'e');
  }
  const [integer, decimals] = String(rounded).split('.');
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decimals ? `${grouped}.${decimals}` : grouped;
}

function tokenize(expression) {
  const source = String(expression)
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/,/g, '');
  const tokens = [];
  let index = 0;
  let expectOperand = true;

  while (index < source.length) {
    const char = source[index];

    if (char === ' ') {
      index += 1;
      continue;
    }

    if (/[0-9.]/.test(char)) {
      let number = '';
      while (index < source.length && /[0-9.]/.test(source[index])) {
        number += source[index];
        index += 1;
      }
      if ((source[index] === 'e' || source[index] === 'E') && /[0-9+\-]/.test(source[index + 1] || '')) {
        number += 'e';
        index += 1;
        if (source[index] === '+' || source[index] === '-') {
          number += source[index];
          index += 1;
        }
        while (index < source.length && /[0-9]/.test(source[index])) {
          number += source[index];
          index += 1;
        }
      }
      const parsed = Number.parseFloat(number);
      if (Number.isFinite(parsed)) {
        tokens.push({ type: 'number', value: parsed });
        expectOperand = false;
      }
      continue;
    }

    if (char === '(') {
      tokens.push({ type: 'operator', value: '(' });
      expectOperand = true;
      index += 1;
      continue;
    }

    if (char === ')') {
      tokens.push({ type: 'operator', value: ')' });
      expectOperand = false;
      index += 1;
      continue;
    }

    if (char === '-' && expectOperand) {
      tokens.push({ type: 'operator', value: 'u-' });
      index += 1;
      continue;
    }

    if (OPERATORS[char]) {
      tokens.push({ type: 'operator', value: char });
      expectOperand = true;
      index += 1;
      continue;
    }

    index += 1;
  }

  return tokens;
}

function toReversePolish(tokens) {
  const output = [];
  const stack = [];

  tokens.forEach((token) => {
    if (token.type === 'number') {
      output.push(token);
      return;
    }
    if (token.value === '(') {
      stack.push(token);
      return;
    }
    if (token.value === ')') {
      while (stack.length && stack[stack.length - 1].value !== '(') output.push(stack.pop());
      stack.pop();
      return;
    }
    const current = OPERATORS[token.value];
    while (stack.length) {
      const top = stack[stack.length - 1];
      if (top.value === '(') break;
      const topOperator = OPERATORS[top.value];
      const takesPrecedence =
        topOperator.precedence > current.precedence ||
        (topOperator.precedence === current.precedence && !current.right);
      if (!takesPrecedence) break;
      output.push(stack.pop());
    }
    stack.push(token);
  });

  while (stack.length) output.push(stack.pop());
  return output;
}

/** Evaluates an infix expression. Returns null when it is incomplete or invalid. */
export function evaluate(expression) {
  if (!String(expression).trim()) return null;
  try {
    const stack = [];
    const rpn = toReversePolish(tokenize(expression));
    for (let i = 0; i < rpn.length; i += 1) {
      const token = rpn[i];
      if (token.type === 'number') {
        stack.push(token.value);
        continue;
      }
      if (token.value === 'u-') {
        if (!stack.length) return null;
        stack.push(-stack.pop());
        continue;
      }
      const right = stack.pop();
      const left = stack.pop();
      if (left === undefined || right === undefined) return null;
      let value;
      switch (token.value) {
        case '+':
          value = left + right;
          break;
        case '-':
          value = left - right;
          break;
        case '*':
          value = left * right;
          break;
        case '/':
          if (right === 0) return null;
          value = left / right;
          break;
        case '^':
          value = left ** right;
          break;
        default:
          return null;
      }
      stack.push(value);
    }
    if (stack.length !== 1) return null;
    const result = stack[0];
    if (!Number.isFinite(result)) return null;
    return Number(result.toPrecision(12));
  } catch {
    return null;
  }
}

export function factorial(value) {
  if (!Number.isInteger(value) || value < 0) return null;
  let result = 1;
  for (let i = 2; i <= value; i += 1) result *= i;
  return Number.isFinite(result) ? result : null;
}

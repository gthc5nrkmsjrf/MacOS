import { useEffect, useRef, useState } from 'react';
import { History, Sigma } from 'lucide-react';
import WindowHeader from '../WindowHeader';
import { evaluate, factorial, formatNumber, prettify } from './calculator/calcEngine';
import { cn } from '@/lib/utils';

const TRAILING = /(\d*\.?\d+(?:e[+-]?\d+)?)$/i;

function trailingNumber(expression) {
  const match = expression.match(TRAILING);
  return match ? { text: match[0], index: expression.length - match[0].length } : null;
}

const KEY_TONES = {
  number: 'bg-[rgb(var(--mac-panel))] text-[rgb(var(--mac-text))] ring-1 ring-[var(--mac-border)] hover:brightness-[0.97]',
  fn: 'bg-[rgb(var(--mac-chrome))] text-[rgb(var(--mac-text))] hover:brightness-[0.97]',
  op: 'bg-[#FF9F0A] text-white hover:brightness-105',
};

export default function CalculatorApp({ controls }) {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(false);
  const [justEvaluated, setJustEvaluated] = useState(false);
  const [memory, setMemory] = useState(0);
  const [history, setHistory] = useState([]);
  const [scientific, setScientific] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [angle, setAngle] = useState('deg');
  const rootRef = useRef(null);

  useEffect(() => {
    rootRef.current?.focus();
  }, []);

  const trailing = trailingNumber(expression);
  const trimmed = expression.replace(/[+\-*/^]+$/, '');
  const preview = trimmed ? evaluate(trimmed) : null;
  const displayValue = error
    ? 'Not a number'
    : trailing
      ? formatNumber(Number.parseFloat(trailing.text))
      : preview !== null
        ? formatNumber(preview)
        : result !== null
          ? formatNumber(result)
          : '0';

  const currentValue = () => {
    const found = trailingNumber(expression);
    if (found) return Number.parseFloat(found.text);
    const value = evaluate(expression);
    if (value !== null) return value;
    return result ?? 0;
  };

  const digit = (value) => {
    setError(false);
    if (justEvaluated) {
      setExpression(value);
      setJustEvaluated(false);
      setResult(null);
      return;
    }
    const found = trailingNumber(expression);
    if (!found) {
      setExpression(expression + value);
      return;
    }
    if (found.text.includes('e')) {
      setExpression(expression + value);
      return;
    }
    if (found.text === '0') {
      setExpression(`${expression.slice(0, -1)}${value}`);
      return;
    }
    if (found.text.replace('.', '').length >= 12) return;
    setExpression(expression + value);
  };

  const decimal = () => {
    setError(false);
    if (justEvaluated) {
      setExpression('0.');
      setJustEvaluated(false);
      setResult(null);
      return;
    }
    const found = trailingNumber(expression);
    if (!found) {
      setExpression(`${expression}0.`);
      return;
    }
    if (found.text.includes('.')) return;
    setExpression(`${expression}.`);
  };

  const operator = (op) => {
    setError(false);
    let base = justEvaluated && result !== null ? String(result) : expression;
    if (!base) base = '0';
    setJustEvaluated(false);
    if (base.endsWith('(')) {
      if (op === '-') setExpression(`${base}-`);
      return;
    }
    if (/[+\-*/^]$/.test(base)) {
      if (op === '-' && /[*/^]$/.test(base)) {
        setExpression(`${base}-`);
        return;
      }
      setExpression(base.slice(0, -1) + op);
      return;
    }
    setExpression(base + op);
  };

  const equals = () => {
    if (!expression.trim()) return;
    const value = evaluate(expression);
    if (value === null) {
      setError(true);
      return;
    }
    setHistory((current) => [{ id: Date.now(), expression, value }, ...current].slice(0, 40));
    setResult(value);
    setExpression(String(value));
    setJustEvaluated(true);
    setError(false);
  };

  const clearAll = () => {
    setExpression('');
    setResult(null);
    setError(false);
    setJustEvaluated(false);
  };

  const backspace = () => {
    if (justEvaluated) {
      clearAll();
      return;
    }
    setExpression(expression.slice(0, -1));
    setError(false);
  };

  const toggleSign = () => {
    const wrapped = expression.match(/\(-(\d*\.?\d+(?:e[+-]?\d+)?)\)$/i);
    if (wrapped) {
      setExpression(`${expression.slice(0, expression.length - wrapped[0].length)}${wrapped[1]}`);
      return;
    }
    const found = trailingNumber(expression);
    if (!found) return;
    setExpression(`${expression.slice(0, found.index)}(-${found.text})`);
    setJustEvaluated(false);
    setError(false);
  };

  const percent = () => {
    const found = trailingNumber(expression);
    if (!found) return;
    const prefix = expression.slice(0, found.index);
    const value = Number.parseFloat(found.text);
    let converted = value / 100;
    const pending = prefix.match(/([+\-*/^])\s*$/);
    if (pending && (pending[1] === '+' || pending[1] === '-')) {
      const base = evaluate(prefix.slice(0, -1));
      if (base !== null) converted = (base * value) / 100;
    }
    setExpression(prefix + String(Number(converted.toPrecision(12))));
    setJustEvaluated(false);
    setError(false);
  };

  const applyUnary = (fn) => {
    const found = trailingNumber(expression);
    let base;
    let prefix;
    if (found) {
      base = Number.parseFloat(found.text);
      prefix = expression.slice(0, found.index);
    } else {
      const value = evaluate(expression);
      base = value !== null ? value : (result ?? 0);
      prefix = '';
    }
    const next = fn(base);
    if (next === null || !Number.isFinite(next)) {
      setError(true);
      return;
    }
    setExpression(prefix + String(Number(next.toPrecision(12))));
    setJustEvaluated(false);
    setError(false);
  };

  const insertValue = (value) => {
    const found = trailingNumber(expression);
    const text = String(Number(value.toPrecision(12)));
    setExpression(found ? expression.slice(0, found.index) + text : expression + text);
    setJustEvaluated(false);
    setError(false);
  };

  const toRadians = (value) => (angle === 'deg' ? (value * Math.PI) / 180 : value);

  const exponent = () => {
    const found = trailingNumber(expression);
    if (!found || found.text.includes('e')) return;
    setExpression(`${expression}e`);
    setJustEvaluated(false);
  };

  const onKeyDown = (event) => {
    const { key } = event;
    if (/^[0-9]$/.test(key)) {
      event.preventDefault();
      digit(key);
      return;
    }
    if (key === '.' || key === ',') {
      event.preventDefault();
      decimal();
      return;
    }
    if (['+', '-', '*', '/'].includes(key)) {
      event.preventDefault();
      operator(key);
      return;
    }
    if (['^', '(', ')'].includes(key)) {
      event.preventDefault();
      setExpression(expression + key);
      return;
    }
    if (key === 'Enter' || key === '=') {
      event.preventDefault();
      equals();
      return;
    }
    if (key === 'Escape') {
      event.preventDefault();
      clearAll();
      return;
    }
    if (key === 'Backspace') {
      event.preventDefault();
      backspace();
      return;
    }
    if (key === '%') {
      event.preventDefault();
      percent();
    }
  };

  const keys = [
    { label: 'AC', onClick: clearAll, tone: 'fn' },
    { label: '±', onClick: toggleSign, tone: 'fn' },
    { label: '%', onClick: percent, tone: 'fn' },
    { label: '÷', onClick: () => operator('/'), tone: 'op' },
    { label: '7', onClick: () => digit('7'), tone: 'number' },
    { label: '8', onClick: () => digit('8'), tone: 'number' },
    { label: '9', onClick: () => digit('9'), tone: 'number' },
    { label: '×', onClick: () => operator('*'), tone: 'op' },
    { label: '4', onClick: () => digit('4'), tone: 'number' },
    { label: '5', onClick: () => digit('5'), tone: 'number' },
    { label: '6', onClick: () => digit('6'), tone: 'number' },
    { label: '−', onClick: () => operator('-'), tone: 'op' },
    { label: '1', onClick: () => digit('1'), tone: 'number' },
    { label: '2', onClick: () => digit('2'), tone: 'number' },
    { label: '3', onClick: () => digit('3'), tone: 'number' },
    { label: '+', onClick: () => operator('+'), tone: 'op' },
    { label: '0', onClick: () => digit('0'), tone: 'number', span: 2 },
    { label: '.', onClick: decimal, tone: 'number' },
    { label: '=', onClick: equals, tone: 'op' },
  ];

  const scientificKeys = [
    { label: '(', onClick: () => setExpression(`${expression}(`) },
    { label: ')', onClick: () => setExpression(`${expression})`) },
    { label: 'mc', onClick: () => setMemory(0) },
    { label: 'm+', onClick: () => setMemory(memory + currentValue()) },
    { label: 'm−', onClick: () => setMemory(memory - currentValue()) },
    { label: 'mr', onClick: () => insertValue(memory) },
    { label: 'x²', onClick: () => applyUnary((value) => value * value) },
    { label: 'x³', onClick: () => applyUnary((value) => value ** 3) },
    { label: 'xʸ', onClick: () => operator('^') },
    { label: 'eˣ', onClick: () => applyUnary((value) => Math.exp(value)) },
    { label: '10ˣ', onClick: () => applyUnary((value) => 10 ** value) },
    { label: '1/x', onClick: () => applyUnary((value) => (value === 0 ? null : 1 / value)) },
    { label: '√x', onClick: () => applyUnary((value) => (value < 0 ? null : Math.sqrt(value))) },
    { label: 'ln', onClick: () => applyUnary((value) => (value <= 0 ? null : Math.log(value))) },
    { label: 'log₁₀', onClick: () => applyUnary((value) => (value <= 0 ? null : Math.log10(value))) },
    { label: 'sin', onClick: () => applyUnary((value) => Math.sin(toRadians(value))) },
    { label: 'cos', onClick: () => applyUnary((value) => Math.cos(toRadians(value))) },
    { label: 'tan', onClick: () => applyUnary((value) => Math.tan(toRadians(value))) },
    { label: 'π', onClick: () => insertValue(Math.PI) },
    { label: 'e', onClick: () => insertValue(Math.E) },
    { label: 'Rand', onClick: () => insertValue(Math.random()) },
    { label: 'EE', onClick: exponent },
    { label: 'x!', onClick: () => applyUnary(factorial) },
    { label: '|x|', onClick: () => applyUnary((value) => Math.abs(value)) },
    { label: angle === 'deg' ? 'Rad' : 'Deg', onClick: () => setAngle(angle === 'deg' ? 'rad' : 'deg') },
  ];

  return (
    <div
      ref={rootRef}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      onMouseDown={() => rootRef.current?.focus()}
      className="relative flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))] outline-none"
    >
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        title="Calculator"
        right={
          <div className="flex items-center gap-1" data-nodrag>
            <button
              type="button"
              onClick={() => setScientific((value) => !value)}
              aria-label="Scientific mode"
              className={cn(
                'flex h-6 w-6 items-center justify-center rounded-[5px] text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]',
                scientific && 'bg-[var(--mac-hover)] text-[rgb(var(--mac-text))]',
              )}
            >
              <Sigma size={13} />
            </button>
            <button
              type="button"
              onClick={() => setShowHistory((value) => !value)}
              aria-label="History"
              className={cn(
                'flex h-6 w-6 items-center justify-center rounded-[5px] text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]',
                showHistory && 'bg-[var(--mac-hover)] text-[rgb(var(--mac-text))]',
              )}
            >
              <History size={13} />
            </button>
          </div>
        }
      />

      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-2 pb-2 mac-scroll">
        <div className="px-1 pt-2 text-right">
          <div className="flex items-center justify-end gap-1 text-[10.5px] text-[rgb(var(--mac-text-3))]">
            {memory !== 0 && (
              <span className="rounded-[3px] bg-[var(--mac-hover)] px-1 font-semibold">M</span>
            )}
            <span className="truncate">{prettify(expression)}</span>
          </div>
          <div className="truncate text-[32px] font-light leading-tight tracking-tight text-[rgb(var(--mac-text))] tabular-nums">
            {displayValue}
          </div>
        </div>

        {scientific && (
          <div className="grid shrink-0 grid-cols-5 gap-1">
            {scientificKeys.map((key) => (
              <button
                key={key.label}
                type="button"
                onClick={key.onClick}
                className="flex h-[26px] items-center justify-center rounded-[6px] bg-[rgb(var(--mac-chrome))] text-[10px] font-medium text-[rgb(var(--mac-text))] transition hover:brightness-[0.97] active:scale-[0.97]"
              >
                {key.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid min-h-0 flex-1 grid-cols-4 grid-rows-5 gap-1.5">
          {keys.map((key) => (
            <button
              key={key.label}
              type="button"
              onClick={key.onClick}
              className={cn(
                'flex h-full min-h-[34px] items-center justify-center rounded-[9px] text-[16px] font-medium transition active:scale-[0.98]',
                KEY_TONES[key.tone],
                key.span === 2 && 'col-span-2',
              )}
            >
              {key.label}
            </button>
          ))}
        </div>
      </div>

      {showHistory && (
        <div className="absolute inset-y-0 right-0 top-[38px] z-20 flex w-[148px] flex-col border-l border-[var(--mac-border)] bg-[rgb(var(--mac-panel))]/95 backdrop-blur-xl">
          <div className="flex items-center justify-between px-2 py-1.5 text-[10.5px] font-semibold text-[rgb(var(--mac-text-2))]">
            <span>History</span>
            <button
              type="button"
              onClick={() => setHistory([])}
              className="rounded px-1 text-[10px] font-normal hover:bg-[var(--mac-hover)]"
            >
              Clear
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-1 pb-2 mac-scroll">
            {history.length ? (
              history.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => insertValue(entry.value)}
                  className="mb-0.5 block w-full rounded-[5px] px-1.5 py-1 text-right hover:bg-[var(--mac-hover)]"
                >
                  <span className="block truncate text-[9.5px] text-[rgb(var(--mac-text-3))]">
                    {prettify(entry.expression)}
                  </span>
                  <span className="block truncate text-[12px] text-[rgb(var(--mac-text))] tabular-nums">
                    = {formatNumber(entry.value)}
                  </span>
                </button>
              ))
            ) : (
              <div className="px-2 py-2 text-[10.5px] leading-snug text-[rgb(var(--mac-text-3))]">
                Your calculations will appear here.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

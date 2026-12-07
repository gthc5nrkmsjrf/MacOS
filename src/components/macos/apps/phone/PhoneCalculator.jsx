import { useState } from 'react';
import { evaluate, formatNumber } from '../calculator/calcEngine';

const KEYS = [
  ['C', 'light'],
  ['⌫', 'light'],
  ['%', 'light'],
  ['÷', 'op'],
  ['7', 'num'],
  ['8', 'num'],
  ['9', 'num'],
  ['×', 'op'],
  ['4', 'num'],
  ['5', 'num'],
  ['6', 'num'],
  ['−', 'op'],
  ['1', 'num'],
  ['2', 'num'],
  ['3', 'num'],
  ['+', 'op'],
  ['±', 'num'],
  ['0', 'num'],
  ['.', 'num'],
  ['=', 'op'],
];

const STYLES = {
  num: 'bg-white/15 text-white',
  op: 'bg-[#FF9F0A] text-white',
  light: 'bg-white/30 text-white',
};

export default function PhoneCalculator() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState(0);

  const press = (key) => {
    if (key === 'C') {
      setExpression('');
      setResult(0);
      return;
    }
    if (key === '⌫') {
      setExpression((value) => value.slice(0, -1));
      return;
    }
    if (key === '=') {
      const value = evaluate(expression);
      if (value !== null) {
        setResult(value);
        setExpression(formatNumber(value));
      }
      return;
    }
    if (key === '±') {
      setExpression((value) => (value.startsWith('-') ? value.slice(1) : `-${value}`));
      return;
    }
    const symbol = key === '×' ? '*' : key === '÷' ? '/' : key === '−' ? '-' : key;
    setExpression((value) => `${value}${symbol}`);
  };

  const preview = evaluate(expression);

  return (
    <div className="flex h-full min-h-0 flex-col gap-2 p-2.5">
      <div className="rounded-xl bg-black/35 px-3 py-3 text-right">
        <p className="truncate text-[11px] text-white/50">{expression || ' '}</p>
        <p className="truncate text-[26px] font-light text-white">
          {preview !== null ? formatNumber(preview) : formatNumber(result)}
        </p>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-4 grid-rows-5 gap-1.5">
        {KEYS.map(([key, kind]) => (
          <button
            key={key}
            type="button"
            onClick={() => press(key)}
            className={`flex items-center justify-center rounded-xl text-[15px] font-medium transition active:scale-95 ${STYLES[kind]}`}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}

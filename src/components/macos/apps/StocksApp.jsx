import { useEffect, useMemo, useState } from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import WindowHeader from '../WindowHeader';
import { cn } from '@/lib/utils';

const START = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 232.41, change: 1.24, cap: '3.52T', pe: '34.1' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 428.9, change: -0.62, cap: '3.19T', pe: '36.4' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 138.72, change: 2.81, cap: '3.40T', pe: '52.8' },
  { symbol: 'TSLA', name: 'Tesla, Inc.', price: 352.1, change: -1.45, cap: '1.13T', pe: '94.2' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 176.33, change: 0.88, cap: '2.16T', pe: '24.7' },
  { symbol: 'AMZN', name: 'Amazon.com, Inc.', price: 214.05, change: 0.34, cap: '2.26T', pe: '41.5' },
];

function buildSeries(seed) {
  const points = [];
  let value = 50;
  for (let index = 0; index < 28; index += 1) {
    value += Math.sin((index + seed) * 1.3) * 3.4 + Math.cos((index + seed) * 0.55) * 2.1;
    points.push(value);
  }
  return points;
}

function sparkPoints(values, width = 100, height = 32) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  return values
    .map(
      (value, index) =>
        `${(index / (values.length - 1)) * width},${height - ((value - min) / span) * height}`,
    )
    .join(' ');
}

const money = (value) =>
  value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function StocksApp({ controls }) {
  const [quotes, setQuotes] = useState(START);
  const [selected, setSelected] = useState(START[0].symbol);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setQuotes((current) =>
        current.map((quote) => {
          const drift = (Math.random() - 0.5) * 0.7;
          return {
            ...quote,
            price: Math.max(1, quote.price + drift),
            change: Number((quote.change + drift / 2).toFixed(2)),
          };
        }),
      );
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const active = quotes.find((quote) => quote.symbol === selected) || quotes[0];
  const series = useMemo(() => buildSeries(active.symbol.length * 3), [active.symbol]);
  const positive = active.change >= 0;
  const color = positive ? '#30D158' : '#FF453A';
  const points = sparkPoints(series);

  return (
    <div className="flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        title="Stocks"
      />

      <div className="flex min-h-0 flex-1">
        <aside className="tahoe-pane hidden w-[214px] shrink-0 flex-col overflow-y-auto border-r border-[var(--mac-border)] p-2 mac-scroll sm:flex">
          <div className="px-1 pb-1 text-[10px] font-semibold uppercase tracking-wide text-[rgb(var(--mac-text-3))]">
            Watchlist
          </div>
          {quotes.map((quote) => (
            <button
              key={quote.symbol}
              type="button"
              onClick={() => setSelected(quote.symbol)}
              className={cn(
                'mb-0.5 flex items-center gap-2 rounded-[7px] px-1.5 py-[5px] text-left transition',
                quote.symbol === selected ? 'bg-[var(--mac-select)]' : 'hover:bg-[var(--mac-hover)]',
              )}
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] font-semibold text-[rgb(var(--mac-text))]">
                  {quote.symbol}
                </span>
                <span className="block truncate text-[10px] text-[rgb(var(--mac-text-3))]">
                  {quote.name}
                </span>
              </span>
              <span className="text-right">
                <span className="block text-[11.5px] tabular-nums text-[rgb(var(--mac-text))]">
                  {money(quote.price)}
                </span>
                <span
                  className="block text-[10px] tabular-nums"
                  style={{ color: quote.change >= 0 ? '#30D158' : '#FF453A' }}
                >
                  {quote.change >= 0 ? '+' : ''}
                  {quote.change.toFixed(2)}%
                </span>
              </span>
            </button>
          ))}
        </aside>

        <div className="min-w-0 flex-1 overflow-y-auto p-3 mac-scroll">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[16px] font-semibold text-[rgb(var(--mac-text))]">
                {active.name}
              </div>
              <div className="text-[10.5px] text-[rgb(var(--mac-text-3))]">
                {active.symbol} · NASDAQ · Real-time
              </div>
            </div>
            <div className="text-right">
              <div className="text-[24px] font-semibold tabular-nums text-[rgb(var(--mac-text))]">
                ${money(active.price)}
              </div>
              <div
                className="flex items-center justify-end gap-1 text-[11px] font-medium"
                style={{ color }}
              >
                {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {positive ? '+' : ''}
                {active.change.toFixed(2)}%
              </div>
            </div>
          </div>

          <div className="mt-2 rounded-[12px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] p-2">
            <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="h-[132px] w-full">
              <polygon points={`0,32 ${points} 100,32`} fill={color} opacity="0.12" />
              <polyline
                points={points}
                fill="none"
                stroke={color}
                strokeWidth="1.4"
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex justify-between px-1 text-[9px] text-[rgb(var(--mac-text-3))]">
              <span>9:30</span>
              <span>11:00</span>
              <span>12:30</span>
              <span>2:00</span>
              <span>4:00</span>
            </div>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {[
              { label: 'Open', value: `$${money(active.price * 0.994)}` },
              { label: 'High', value: `$${money(active.price * 1.012)}` },
              { label: 'Low', value: `$${money(active.price * 0.981)}` },
              { label: 'Market Cap', value: active.cap },
              { label: 'P/E Ratio', value: active.pe },
              { label: 'Volume', value: '48.2M' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-[9px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] px-2 py-1.5"
              >
                <div className="text-[9px] uppercase tracking-wide text-[rgb(var(--mac-text-3))]">
                  {stat.label}
                </div>
                <div className="text-[11.5px] font-medium tabular-nums text-[rgb(var(--mac-text))]">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

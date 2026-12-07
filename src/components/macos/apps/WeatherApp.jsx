import {
  Cloud,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Droplets,
  Eye,
  Sun,
  Wind,
} from 'lucide-react';
import WindowHeader from '../WindowHeader';

const CONDITIONS = {
  sunny: Sun,
  partly: CloudSun,
  cloudy: Cloud,
  rain: CloudRain,
  snow: CloudSnow,
  storm: CloudLightning,
};

const HOURLY = [
  { time: 'Now', temp: 46, condition: 'partly' },
  { time: '10AM', temp: 48, condition: 'partly' },
  { time: '11AM', temp: 50, condition: 'sunny' },
  { time: '12PM', temp: 51, condition: 'sunny' },
  { time: '1PM', temp: 51, condition: 'partly' },
  { time: '2PM', temp: 50, condition: 'cloudy' },
  { time: '3PM', temp: 49, condition: 'cloudy' },
  { time: '4PM', temp: 47, condition: 'rain' },
  { time: '5PM', temp: 45, condition: 'rain' },
  { time: '6PM', temp: 43, condition: 'cloudy' },
  { time: '7PM', temp: 42, condition: 'partly' },
  { time: '8PM', temp: 41, condition: 'partly' },
];

const DAILY = [
  { day: 'Today', low: 39, high: 51, condition: 'partly' },
  { day: 'Tue', low: 38, high: 49, condition: 'rain' },
  { day: 'Wed', low: 36, high: 47, condition: 'cloudy' },
  { day: 'Thu', low: 35, high: 45, condition: 'rain' },
  { day: 'Fri', low: 37, high: 48, condition: 'partly' },
  { day: 'Sat', low: 40, high: 52, condition: 'sunny' },
  { day: 'Sun', low: 42, high: 54, condition: 'sunny' },
  { day: 'Mon', low: 41, high: 50, condition: 'partly' },
  { day: 'Tue', low: 39, high: 47, condition: 'cloudy' },
  { day: 'Wed', low: 37, high: 46, condition: 'rain' },
];

const RANGE = { min: 30, max: 60 };

export default function WeatherApp({ controls }) {
  const current = HOURLY[0];

  return (
    <div className="flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        title="Weather"
      />

      <div
        className="min-h-0 flex-1 overflow-y-auto p-3 text-white mac-scroll"
        style={{
          backgroundImage:
            'linear-gradient(180deg, #245E9E 0%, #3C86C8 42%, #6FB2E0 100%)',
        }}
      >
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="text-[15px] font-semibold">New York</div>
            <div className="text-[10.5px] text-white/70">Partly Cloudy</div>
            <div className="mt-1 flex items-start">
              <span className="text-[46px] font-light leading-none">46</span>
              <span className="mt-1 text-[18px] font-light">°</span>
            </div>
            <div className="text-[10.5px] text-white/70">H:51° L:39° · Feels like 43°</div>
          </div>
          <div className="flex items-center gap-2">
            <CloudSun size={46} strokeWidth={1.2} className="text-white/90" />
          </div>
        </div>

        <div className="mt-3 rounded-[14px] border border-white/20 bg-white/15 px-2 py-2 backdrop-blur-xl">
          <div className="mb-1 px-1 text-[9.5px] font-semibold uppercase tracking-wide text-white/70">
            Hourly forecast
          </div>
          <div className="flex gap-1 overflow-x-auto pb-1">
            {HOURLY.map((hour) => {
              const Icon = CONDITIONS[hour.condition] || Cloud;
              return (
                <div
                  key={hour.time}
                  className="flex min-w-[46px] flex-col items-center gap-1 rounded-[9px] px-1 py-1 hover:bg-white/10"
                >
                  <span className="text-[9.5px] text-white/80">{hour.time}</span>
                  <Icon size={15} className="text-white/90" />
                  <span className="text-[11.5px] font-medium">{hour.temp}°</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-2 rounded-[14px] border border-white/20 bg-white/15 px-2 py-2 backdrop-blur-xl">
          <div className="mb-1 px-1 text-[9.5px] font-semibold uppercase tracking-wide text-white/70">
            10-day forecast
          </div>
          {DAILY.map((day, index) => {
            const Icon = CONDITIONS[day.condition] || Cloud;
            const left = ((day.low - RANGE.min) / (RANGE.max - RANGE.min)) * 100;
            const width = ((day.high - day.low) / (RANGE.max - RANGE.min)) * 100;
            return (
              <div
                key={`${day.day}-${index}`}
                className="flex items-center gap-2 border-t border-white/10 py-[5px] first:border-t-0"
              >
                <span className="w-[38px] shrink-0 text-[11px] font-medium">{day.day}</span>
                <Icon size={14} className="shrink-0 text-white/85" />
                <span className="w-[24px] shrink-0 text-right text-[10.5px] text-white/70">
                  {day.low}°
                </span>
                <span className="relative h-[4px] flex-1 rounded-full bg-white/25">
                  <span
                    className="absolute top-0 h-full rounded-full bg-gradient-to-r from-[#7ED0FF] to-[#FFD84D]"
                    style={{ left: `${left}%`, width: `${Math.max(width, 4)}%` }}
                  />
                </span>
                <span className="w-[24px] shrink-0 text-[10.5px]">{day.high}°</span>
              </div>
            );
          })}
        </div>

        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {[
            { label: 'Humidity', value: '62%', icon: Droplets },
            { label: 'Wind', value: '8 mph', icon: Wind },
            { label: 'Visibility', value: '10 mi', icon: Eye },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-[11px] border border-white/20 bg-white/15 px-2 py-1.5 backdrop-blur-xl"
              >
                <div className="flex items-center gap-1 text-[8.5px] uppercase tracking-wide text-white/65">
                  <Icon size={9} /> {item.label}
                </div>
                <div className="text-[13px] font-medium">{item.value}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import IconFrame from './IconFrame';

const COLORS = ['#FF5F57', '#FEBC2E', '#28C840', '#2F9BFF', '#A259FF', '#FF6EC7', '#00C7BE', '#FF9F0A', '#8E8E93'];

export default function LaunchpadIcon({ className }) {
  return (
    <IconFrame className={className} from="#FDFDFE" to="#D7D7DE">
      {COLORS.map((color, i) => (
        <rect
          key={color}
          x={20.5 + (i % 3) * 20}
          y={20.5 + Math.floor(i / 3) * 20}
          width="15"
          height="15"
          rx="4"
          fill={color}
        />
      ))}
    </IconFrame>
  );
}

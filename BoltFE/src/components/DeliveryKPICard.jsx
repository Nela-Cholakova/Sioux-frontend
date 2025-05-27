import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import PropTypes from "prop-types";
import "./css/DeliveryKPICard.css";

const colorVariants = {
  green: "color-green",
  yellow: "color-yellow",
  red: "color-red",
};

export default function DeliveryKPICard({
  icon: Icon,
  label,
  value,
  formattedValue,
  trend,
  changePercent,
  color = "green",
  dateRange,
  loading = false,
}) {
  const TrendIcon = trend === "up" ? ArrowUpRight : ArrowDownRight;
  const [animatedValue, setAnimatedValue] = useState(value);
  const prevValue = useRef(value);

  useEffect(() => {
    if (loading) return;
    if (value !== prevValue.current) {
      const start = prevValue.current;
      const end = value;
      const duration = 500;
      const startTime = performance.now();

      const animate = (time) => {
        const progress = Math.min((time - startTime) / duration, 1);
        const next = Math.floor(start + (end - start) * progress);
        setAnimatedValue(next);
        if (progress < 1) requestAnimationFrame(animate);
      };

      requestAnimationFrame(animate);
      prevValue.current = value;
    }
  }, [value, loading]);

  return (
    <div className="delivery-card" title={`From ${dateRange?.start} to ${dateRange?.end}`}>
      {loading ? (
        <div className="delivery-card-skeleton" />
      ) : (
        <>
          <div className="delivery-card-content">
            <div className="delivery-icon-wrapper">
              <Icon className={`icon-large ${colorVariants[color]}`} />
            </div>
            <div>
              <div className="label">{label}</div>
              <div className="value">{formattedValue || animatedValue}</div>
            </div>
          </div>
          {changePercent !== null && (
            <div className={`change-indicator ${colorVariants[color]}`}>
              <TrendIcon className="icon-small" />
              {changePercent}%
            </div>
          )}
        </>
      )}
    </div>
  );
}

DeliveryKPICard.propTypes = {
  icon: PropTypes.elementType.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  formattedValue: PropTypes.string,
  trend: PropTypes.oneOf(["up", "down"]),
  changePercent: PropTypes.number,
  color: PropTypes.oneOf(["green", "yellow", "red"]),
  dateRange: PropTypes.shape({
    start: PropTypes.string,
    end: PropTypes.string,
  }),
  loading: PropTypes.bool,
};

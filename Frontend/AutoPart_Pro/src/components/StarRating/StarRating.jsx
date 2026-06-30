import { useId } from "react";
import "./StarRating.css";

const STAR_PATH = "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z";
const ACTIVE = "#fd651e";
const INACTIVE = "#d1d5db";

const StarRating = ({ rating = 0, size = 16 }) => {
  const uid = useId();
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push("full");
    } else if (i === Math.ceil(rating) && rating % 1 >= 0.3 && rating % 1 <= 0.7) {
      stars.push("half");
    } else {
      stars.push("empty");
    }
  }

  return (
    <span className="sr-wrapper" style={{ fontSize: 0, lineHeight: 0 }}>
      {stars.map((type, i) => {
        if (type === "half") {
          const gradId = `${uid}-half-${i}`;
          return (
            <svg key={i} className="sr-star" width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id={gradId}>
                  <stop offset="50%" stopColor={ACTIVE} />
                  <stop offset="50%" stopColor={INACTIVE} />
                </linearGradient>
              </defs>
              <path d={STAR_PATH} fill={`url(#${gradId})`} />
            </svg>
          );
        }
        return (
          <svg key={i} className="sr-star" width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d={STAR_PATH} fill={type === "full" ? ACTIVE : INACTIVE} />
          </svg>
        );
      })}
    </span>
  );
};

export default StarRating;

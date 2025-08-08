import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStar as faStarSolid,
  faStarHalfAlt,
} from "@fortawesome/free-solid-svg-icons";
import { faStar as faStarRegular } from "@fortawesome/free-regular-svg-icons";

interface RatingProps {
  value: number; // nilai rating (contoh: 3.5)
  max?: number; // jumlah maksimal bintang
  size?: string; // ukuran bintang (Tailwind class)
  color?: string; // warna bintang (Tailwind class)
}

const Rating: React.FC<RatingProps> = ({
  value,
  max = 5,
  size = "text-xl",
  color = "text-yellow-500",
}) => {
  return (
    <div className={`flex gap-1 ${size} ${color}`}>
      {Array.from({ length: max }, (_, i) => {
        const starNumber = i + 1;

        if (value >= starNumber) {
          return <FontAwesomeIcon key={i} icon={faStarSolid} />;
        } else if (value >= starNumber - 0.5) {
          return <FontAwesomeIcon key={i} icon={faStarHalfAlt} />;
        } else {
          return <FontAwesomeIcon key={i} icon={faStarRegular} />;
        }
      })}
    </div>
  );
};

export default Rating;

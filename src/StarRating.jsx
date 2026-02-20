import { useState } from "react";

const StarRating = ({
  maxRating = 10,
  color = "#fcc419",
  size = 40,
  onSetRating,
}) => {
  const [rating, setRating] = useState(0);
  const [tempRating, setTempRating] = useState(0);

  const handleRating = (rating) => {
    setRating(rating);
    onSetRating(rating);
  };

  const styles = {
    color,
  };

  return (
    <div className='flex items-center gap-4'>
      <div className='flex gap-1'>
        {Array.from({ length: maxRating }, (_ , i) => (
          <Star
            key={i}
            onHoverIn={() => setTempRating(i + 1)}
            onHoverOut={() => setTempRating(0)}
            onRate={() => handleRating(i + 1)}
            full={tempRating ? tempRating >= i + 1 : rating >= i + 1}
            color={color}
            size={size}
          />
        ))}
      </div>
      <p className={`leading-none m-0 absolute right-4`} style={styles}>
        {tempRating || rating || ""}
      </p>
    </div>
  );
};

const Star = ({ onRate, full, onHoverIn, onHoverOut, color, size }) => {
  const styles = {
    color,
    width: `${size}px`,
    height: `${size}px`,
  };

  return (
    <span
      role='button'
      onClick={onRate}
      onMouseEnter={onHoverIn}
      onMouseLeave={onHoverOut}
    >
      {full ? (
        <ion-icon
          name='star'
          className={`block cursor-pointer`}
          style={styles}
        ></ion-icon>
      ) : (
        <ion-icon
          name='star-outline'
          className={`block cursor-pointer`}
          style={styles}
        ></ion-icon>
      )}
    </span>
  );
};

export default StarRating;

import React from 'react';

const StarRating = ({ rating, onRate }) => {
  return (
    <div className="flex">
      {[...Array(5)].map((_, i) => {
        const value = i + 1;
        return (
          <span
            key={i}
            className={`cursor-pointer text-2xl ${
              value <= rating ? 'text-yellow-400' : 'text-gray-400'
            }`}
            onClick={() => onRate(value)}
          >
            ★
          </span>
        );
      })}
    </div>
  );
};

export default StarRating;

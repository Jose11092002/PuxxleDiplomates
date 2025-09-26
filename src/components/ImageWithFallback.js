import { useState } from 'react';

export default function ImageWithFallback({ src, alt, style, fallback = 'https://via.placeholder.com/800x400?text=Image+not+available', ...rest }) {
  const [error, setError] = useState(false);
  const finalSrc = error ? fallback : src;
  return (
    <img
      src={finalSrc}
      alt={alt}
      onError={() => setError(true)}
      style={style}
      {...rest}
    />
  );
} 
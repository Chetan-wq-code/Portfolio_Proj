import React from 'react';
import useInView from '../hooks/useInView';

const directionClass = {
  up: '',
  left: 'reveal-left',
  right: 'reveal-right',
  scale: 'reveal-scale',
};

const Reveal = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className={`reveal ${directionClass[direction] || ''} ${
        inView ? 'is-visible' : ''
      } ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};

export default Reveal;

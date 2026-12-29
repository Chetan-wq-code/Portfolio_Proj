import { createContext, useContext } from 'react';

export const PortfolioContext = createContext(null);

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside a PortfolioProvider');
  }
  return ctx;
};

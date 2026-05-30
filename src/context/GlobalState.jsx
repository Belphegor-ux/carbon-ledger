import React, { createContext, useState, useContext } from 'react';

const GlobalContext = createContext();

export const useGlobalState = () => useContext(GlobalContext);

export const GlobalProvider = ({ children }) => {
  const [balanceUSD, setBalanceUSD] = useState(10000.00);
  const [balanceCO2, setBalanceCO2] = useState(500.00);
  
  // Track transactions for the wallet history
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'credit', asset: 'tCO2', amount: 500, date: new Date().toISOString() },
    { id: 2, type: 'credit', asset: 'USD', amount: 10000, date: new Date().toISOString() }
  ]);

  const executeTrade = (type, price, amount) => {
    const cost = price * amount;
    
    if (type === 'buy') {
      if (balanceUSD < cost) {
        alert('Insufficient USD balance!');
        return false;
      }
      setBalanceUSD(prev => prev - cost);
      setBalanceCO2(prev => prev + parseFloat(amount));
      setTransactions(prev => [
        { id: Date.now(), type: 'debit', asset: 'USD', amount: cost, date: new Date().toISOString() },
        { id: Date.now()+1, type: 'credit', asset: 'tCO2', amount: parseFloat(amount), date: new Date().toISOString() },
        ...prev
      ]);
      return true;
    } else if (type === 'sell') {
      if (balanceCO2 < amount) {
        alert('Insufficient tCO2 balance!');
        return false;
      }
      setBalanceCO2(prev => prev - parseFloat(amount));
      setBalanceUSD(prev => prev + cost);
      setTransactions(prev => [
        { id: Date.now(), type: 'debit', asset: 'tCO2', amount: parseFloat(amount), date: new Date().toISOString() },
        { id: Date.now()+1, type: 'credit', asset: 'USD', amount: cost, date: new Date().toISOString() },
        ...prev
      ]);
      return true;
    }
  };

  return (
    <GlobalContext.Provider value={{ balanceUSD, balanceCO2, transactions, executeTrade, setBalanceCO2, setTransactions }}>
      {children}
    </GlobalContext.Provider>
  );
};

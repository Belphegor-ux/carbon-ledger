import React from 'react';
import { useGlobalState } from '../../context/GlobalState';
import './Wallet.css';

const Wallet = () => {
  const { balanceUSD, balanceCO2, transactions } = useGlobalState();

  return (
    <div className="wallet-container">
      <h2 className="wallet-title">Digital Carbon Wallet</h2>
      
      <div className="glass-card balance-card" style={{ marginBottom: '2rem' }}>
        <h3>Total Balance</h3>
        <div className="balance-amount text-gradient">
          {balanceCO2.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="balance-currency">tCO2</span>
        </div>
        <div style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
          {balanceUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="balance-currency">USD</span>
        </div>
        <button className="btn btn-primary" style={{ marginTop: '1rem' }}>Offset Emissions</button>
      </div>

      <div className="glass-card transactions-card">
        <h3>Transaction History</h3>
        <div className="transaction-list">
          {transactions.map(tx => (
            <div key={tx.id} className="transaction-item" style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
              <div className="tx-info">
                <div className="tx-desc" style={{ fontWeight: 'bold' }}>
                   {tx.type === 'credit' ? 'Received' : 'Sent'} {tx.asset}
                </div>
                <div className="tx-date" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                   {new Date(tx.date).toLocaleString()}
                </div>
              </div>
              <div className={`tx-amount ${tx.type === 'credit' ? 'text-green' : 'text-red'}`} style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                {tx.type === 'credit' ? '+' : '-'}{tx.amount.toLocaleString()} {tx.asset}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wallet;

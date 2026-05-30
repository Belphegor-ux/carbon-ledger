import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useGlobalState } from '../../context/GlobalState';
import './Dashboard.css';

const COLORS = ['#0ecb81', '#fcd535'];

const Dashboard = () => {
  const { balanceUSD, balanceCO2 } = useGlobalState();
  
  const estimatedCO2Value = balanceCO2 * 13.25; // using roughly current price
  const totalBalance = balanceUSD + estimatedCO2Value;
  
  const data = [
    { name: 'USD Cash', value: balanceUSD },
    { name: 'tCO2 Asset', value: estimatedCO2Value }
  ];

  const pnl24h = 350.50;
  const pnlPercent = 2.53;
  const isPositive = pnl24h >= 0;

  return (
    <div className="portfolio-container">
      <div className="portfolio-header">
        <h2 className="portfolio-title">Portfolio Overview</h2>
      </div>
      
      <div className="portfolio-grid">
        <div className="glass-card balance-card">
          <h3 className="text-secondary card-heading">Estimated Balance</h3>
          <div className="balance-value mono-text">
            ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="pnl-container">
            <span className="text-secondary pnl-label">24h PNL</span>
            <span className={`pnl-value mono-text ${isPositive ? 'text-green' : 'text-red'}`}>
              {isPositive ? '+' : '-'}${Math.abs(pnl24h).toFixed(2)} ({isPositive ? '+' : ''}{pnlPercent}%)
            </span>
          </div>
        </div>

        <div className="glass-card allocation-card">
          <h3 className="text-secondary card-heading">Asset Allocation</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={data}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                  formatter={(value) => `$${value.toLocaleString('en-US')}`}
                />
                <Legend iconType="circle" wrapperStyle={{ color: 'var(--text-secondary)', fontSize: '12px' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

import React, { useState, useEffect } from 'react';
import { useGlobalState } from '../../context/GlobalState';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const initialData = [
  { time: '10:00', price: 13.00 },
  { time: '11:00', price: 13.15 },
  { time: '12:00', price: 12.90 },
  { time: '13:00', price: 13.10 },
  { time: '14:00', price: 13.30 },
  { time: '15:00', price: 13.20 },
  { time: '16:00', price: 13.25 },
];

export default function Marketplace() {
  const { balanceUSD, balanceCO2, executeTrade } = useGlobalState();
  const [orderType, setOrderType] = useState('buy');
  const [price, setPrice] = useState('13.25');
  const [amount, setAmount] = useState('');
  const [currentPrice, setCurrentPrice] = useState(13.25);
  const [data, setData] = useState(initialData);

  const [orderBookAsks, setOrderBookAsks] = useState([
    { price: 13.35, amount: 1500, total: 1500 },
    { price: 13.30, amount: 2300, total: 3800 },
    { price: 13.28, amount: 500, total: 4300 },
    { price: 13.26, amount: 1200, total: 5500 },
  ]);

  const [orderBookBids, setOrderBookBids] = useState([
    { price: 13.24, amount: 800, total: 800 },
    { price: 13.20, amount: 3100, total: 3900 },
    { price: 13.15, amount: 4500, total: 8400 },
    { price: 13.10, amount: 2000, total: 10400 },
  ]);

  // Simulate Live Market Data
  useEffect(() => {
    const interval = setInterval(() => {
      // Fluctuate price by +/- 0.05
      const change = (Math.random() - 0.5) * 0.1;
      const newPrice = Number((currentPrice + change).toFixed(2));
      setCurrentPrice(newPrice);
      
      // Keep price input updated if they haven't typed
      setPrice((prev) => {
        if (Math.abs(parseFloat(prev) - currentPrice) < 0.1) return newPrice.toFixed(2);
        return prev;
      });

      // Update Chart Data
      setData(prevData => {
        const newData = [...prevData];
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
        newData.push({ time: timeStr, price: newPrice });
        if (newData.length > 20) newData.shift();
        return newData;
      });

      // Fluctuate Order Book amounts to simulate trading activity
      setOrderBookAsks(prev => prev.map(ask => ({ ...ask, amount: Math.max(100, ask.amount + Math.floor((Math.random() - 0.5) * 200)) })));
      setOrderBookBids(prev => prev.map(bid => ({ ...bid, amount: Math.max(100, bid.amount + Math.floor((Math.random() - 0.5) * 200)) })));

    }, 2000); // Tick every 2 seconds

    return () => clearInterval(interval);
  }, [currentPrice]);

  return (
    <div className="container" style={{ padding: '1rem 0' }}>
      <div className="trade-layout">
        {/* Left: Live Order Book */}
        <div className="glass-card flex-col" style={{ padding: '1rem', overflowY: 'hidden' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1rem', color: 'var(--primary-accent)' }}>Live Order Book</h3>
          
          <table className="data-table mono-text">
            <thead>
              <tr>
                <th>Price(USD)</th>
                <th style={{ textAlign: 'right' }}>Amount(tCO2)</th>
                <th style={{ textAlign: 'right' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {orderBookAsks.slice().reverse().map((ask, i) => (
                <tr key={`ask-${i}`}>
                  <td className="text-red">{ask.price.toFixed(2)}</td>
                  <td style={{ textAlign: 'right' }}>{ask.amount}</td>
                  <td style={{ textAlign: 'right' }}>{ask.amount * 2 /* mocked total */}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ padding: '1rem 0', textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold' }} className={currentPrice >= 13.25 ? "text-green" : "text-red"}>
            {currentPrice.toFixed(2)}
            <span style={{ fontSize: '0.8rem', marginLeft: '0.5rem', color: 'var(--text-secondary)' }}>${currentPrice.toFixed(2)}</span>
          </div>

          <table className="data-table mono-text">
            <tbody>
              {orderBookBids.map((bid, i) => (
                <tr key={`bid-${i}`}>
                  <td className="text-green">{bid.price.toFixed(2)}</td>
                  <td style={{ textAlign: 'right' }}>{bid.amount}</td>
                  <td style={{ textAlign: 'right' }}>{bid.amount * 2 /* mocked total */}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Middle: Live Price Chart */}
        <div className="glass-card flex-col" style={{ padding: '1rem' }}>
          <div className="flex-between" style={{ marginBottom: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', margin: 0 }}>C-CREDIT / USD</h2>
              <span className="text-secondary" style={{ fontSize: '0.875rem' }}>Global Carbon Index (Powered by Trae)</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className={currentPrice >= 13.25 ? "text-green" : "text-red"} style={{ fontSize: '1.25rem', fontWeight: 'bold', fontFamily: 'Monaco, monospace' }}>
                {currentPrice.toFixed(2)}
              </div>
              <div className="text-green" style={{ fontSize: '0.875rem' }}>+{( (currentPrice - 13.00)/13.00 * 100 ).toFixed(2)}%</div>
            </div>
          </div>
          
          <div style={{ flex: 1, minHeight: '400px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary-accent)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--secondary-accent)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
                <XAxis dataKey="time" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                <YAxis domain={['auto', 'auto']} stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} orientation="right" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--primary-accent)' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Area type="monotone" dataKey="price" stroke="var(--primary-accent)" strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Order Form */}
        <div className="glass-card flex-col" style={{ padding: '1rem' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1rem', color: 'var(--primary-accent)' }}>Place Order</h3>
          
          <div className="flex-between" style={{ marginBottom: '1rem', gap: '0.5rem' }}>
            <button 
              className={`btn ${orderType === 'buy' ? 'btn-green' : 'btn-outline'}`}
              style={{ flex: 1 }}
              onClick={() => setOrderType('buy')}
            >
              Buy
            </button>
            <button 
              className={`btn ${orderType === 'sell' ? 'btn-red' : 'btn-outline'}`}
              style={{ flex: 1 }}
              onClick={() => setOrderType('sell')}
            >
              Sell
            </button>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <div className="flex-between text-secondary" style={{ fontSize: '0.875rem', marginBottom: '0.25rem' }}>
              <span>Avail</span>
              <span className="mono-text">{orderType === 'buy' ? `${balanceUSD.toFixed(2)} USD` : `${balanceCO2.toFixed(2)} tCO2`}</span>
            </div>
            <div className="flex-between text-secondary" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
              <span>Price</span>
            </div>
            <div style={{ background: 'var(--bg-dark)', display: 'flex', alignItems: 'center', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
              <input 
                type="number" 
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', outline: 'none' }}
              />
              <span className="text-secondary mono-text">USD</span>
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <div className="flex-between text-secondary" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
              <span>Amount</span>
            </div>
            <div style={{ background: 'var(--bg-dark)', display: 'flex', alignItems: 'center', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', outline: 'none' }}
              />
              <span className="text-secondary mono-text">tCO2</span>
            </div>
          </div>

          <div className="flex-between" style={{ marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            <span className="text-secondary">Total</span>
            <span className="mono-text">{(parseFloat(price || 0) * parseFloat(amount || 0)).toFixed(2)} USD</span>
          </div>

          <button 
            className={`btn ${orderType === 'buy' ? 'btn-green' : 'btn-red'}`} 
            style={{ width: '100%', padding: '0.75rem', fontSize: '1rem', textTransform: 'uppercase', fontWeight: 'bold' }}
            onClick={() => {
               if(!amount || amount <= 0) {
                 alert("Enter a valid amount");
                 return;
               }
               const success = executeTrade(orderType, parseFloat(price), parseFloat(amount));
               if(success) {
                 setAmount('');
                 alert(`Successfully ${orderType === 'buy' ? 'bought' : 'sold'} ${amount} tCO2!`);
               }
            }}
          >
            {orderType === 'buy' ? 'Execute Buy' : 'Execute Sell'}
          </button>
        </div>
      </div>
    </div>
  );
}

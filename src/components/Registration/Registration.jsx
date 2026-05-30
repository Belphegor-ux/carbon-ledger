import React, { useState } from 'react';
import './Registration.css';

const Registration = () => {
  const [formData, setFormData] = useState({
    assetType: 'solar',
    scale: '',
    walletAddress: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Minting Asset:', formData);
    alert(`Successfully minted ${formData.scale} units of ${formData.assetType} credits to ${formData.walletAddress || 'your wallet'}!`);
  };

  return (
    <div className="registration-container container">
      <div className="glass-card registration-card">
        <div className="registration-header">
          <h2 className="registration-title">Deposit / Generate Asset</h2>
          <p className="registration-subtitle">
            Mint real-world assets into your wallet instantly.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-group">
            <label htmlFor="assetType" className="form-label">
              Asset Type
            </label>
            <div className="select-wrapper">
              <select
                id="assetType"
                name="assetType"
                className="form-select"
                value={formData.assetType}
                onChange={handleChange}
                required
              >
                <option value="solar">Solar Panel</option>
                <option value="reforestation">Reforestation</option>
                <option value="wind">Wind Turbine</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="scale" className="form-label">
              Size / Scale (Units)
            </label>
            <input
              type="number"
              id="scale"
              name="scale"
              className="form-input"
              placeholder="e.g. 10"
              value={formData.scale}
              onChange={handleChange}
              required
              min="1"
              step="1"
            />
          </div>

          <div className="form-group">
            <label htmlFor="walletAddress" className="form-label">
              Destination Wallet
            </label>
            <input
              type="text"
              id="walletAddress"
              name="walletAddress"
              className="form-input"
              placeholder="e.g. 0x123..."
              value={formData.walletAddress}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary submit-btn">
            Mint Credits
          </button>
        </form>
      </div>
    </div>
  );
};

export default Registration;

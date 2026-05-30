import React, { useState } from 'react';
import './TransactionModal.css';

export default function TransactionModal({ credit, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleQuantityChange = (e) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val) && val > 0) {
      if (val > credit.available) {
        setQuantity(credit.available);
      } else {
        setQuantity(val);
      }
    } else if (e.target.value === '') {
      setQuantity('');
    }
  };

  const handleConfirm = () => {
    setIsProcessing(true);
    // Mock processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 1500);
  };

  const totalCost = (quantity || 0) * credit.price;

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-card">
        <button className="modal-close" onClick={onClose} aria-label="Close">
          &times;
        </button>

        {!isSuccess ? (
          <>
            <h3 className="modal-title">Complete Purchase</h3>
            <div className="transaction-summary">
              <div className="summary-row">
                <span className="summary-label">Project</span>
                <span className="summary-value">{credit.name}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Price per Ton</span>
                <span className="summary-value">${credit.price.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Available</span>
                <span className="summary-value">{credit.available.toLocaleString()} tCO2e</span>
              </div>
            </div>

            <div className="purchase-input-group">
              <label htmlFor="credit-quantity">Quantity (tCO2e)</label>
              <input 
                type="number" 
                id="credit-quantity" 
                value={quantity} 
                onChange={handleQuantityChange}
                min="1"
                max={credit.available}
                className="quantity-input"
              />
            </div>

            <div className="transaction-total">
              <span>Total Cost</span>
              <span className="total-amount text-gradient">${totalCost.toFixed(2)}</span>
            </div>

            <button 
              className="btn btn-primary w-100" 
              onClick={handleConfirm}
              disabled={isProcessing || quantity < 1 || quantity > credit.available}
            >
              {isProcessing ? 'Processing...' : 'Confirm Transaction'}
            </button>
          </>
        ) : (
          <div className="success-state">
            <div className="success-icon">✓</div>
            <h3 className="modal-title">Transaction Successful!</h3>
            <p className="success-message">
              You have successfully purchased {quantity} tCO2e from {credit.name}.
            </p>
            <p className="impact-message">
              Thank you for contributing to a greener future.
            </p>
            <button className="btn btn-outline w-100 mt-4" onClick={onClose}>
              Return to Marketplace
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

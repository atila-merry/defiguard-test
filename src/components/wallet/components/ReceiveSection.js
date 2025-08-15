import React from 'react';

export const ReceiveSection = ({ account }) => (
    <div className="receive_section">
        <h4>Receive ETH</h4>
        <p>Share this address to receive ETH:</p>
        <div className="receive_address">
            <input
                type="text"
                className="form-control"
                value={account}
                readOnly
            />
            <button 
                className="btn btn-info copy_btn"
                onClick={() => navigator.clipboard.writeText(account)}
            >
                Copy
            </button>
        </div>
    </div>
); 
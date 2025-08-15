import React from 'react';

export const WalletInfoSection = ({ account, balance, disconnectWallet }) => (
    <div className="wallet_info">
        <h3>Wallet Connected</h3>
        <div className="account_info">
            <p><strong>Address:</strong></p>
            <p className="address_text">{account}</p>
            <p><strong>Balance:</strong> {balance} ETH</p>
        </div>
        <button 
            className="btn btn-secondary disconnect_btn"
            onClick={disconnectWallet}
        >
            Disconnect
        </button>
    </div>
); 
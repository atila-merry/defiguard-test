import React from 'react';

export const ConnectWalletSection = ({ 
    isMetaMaskInstalled, 
    connectWallet, 
    loading 
}) => (
    <div className="connect_section">
        <h3>Connect Your Wallet</h3>
        <p>Connect your MetaMask wallet to start using the ETH wallet interface.</p>
        <button 
            className="btn btn-primary wallet_btn"
            onClick={connectWallet}
            disabled={loading}
        >
            {loading ? 'Connecting...' : 'Connect MetaMask'}
        </button>
        {!isMetaMaskInstalled() && (
            <p className="metamask_warning">
                MetaMask not detected. Please install MetaMask extension.
            </p>
        )}
    </div>
); 
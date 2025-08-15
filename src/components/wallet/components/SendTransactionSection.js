import React from 'react';

export const SendTransactionSection = ({
    recipientAddress,
    setRecipientAddress,
    sendAmount,
    setSendAmount,
    sendTransaction,
    loading
}) => (
    <div className="send_section">
        <h4>Send ETH</h4>
        <div className="form_group">
            <label>Recipient Address:</label>
            <input
                type="text"
                className="form-control"
                placeholder="0x..."
                value={recipientAddress}
                onChange={(e) => setRecipientAddress(e.target.value)}
            />
        </div>
        <div className="form_group">
            <label>Amount (ETH):</label>
            <input
                type="number"
                step="0.0001"
                className="form-control"
                placeholder="0.001"
                value={sendAmount}
                onChange={(e) => setSendAmount(e.target.value)}
            />
        </div>
        <button 
            className="btn btn-success send_btn"
            onClick={sendTransaction}
            disabled={loading}
        >
            {loading ? 'Sending...' : 'Send ETH'}
        </button>
    </div>
); 
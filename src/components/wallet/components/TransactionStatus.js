import React from 'react';

export const TransactionStatus = ({ status }) => {
    if (!status) return null;
    
    return (
        <div className="transaction_status">
            <p>{status}</p>
        </div>
    );
}; 
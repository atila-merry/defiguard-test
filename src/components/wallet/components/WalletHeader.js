import React from 'react';

export const WalletHeader = ({ title, description }) => (
    <div className="row">
        <div className="col-md-12">
            <h1 className="wallet_taital">{title}</h1>
            <p className="wallet_text">{description}</p>
        </div>
    </div>
); 
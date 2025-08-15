import React from 'react';
import { WalletInfoSection } from './WalletInfoSection';
import { WalletActions } from './WalletActions';
import { TransactionStatus } from './TransactionStatus';

export const ConnectedWallet = ({
    account,
    balance,
    disconnectWallet,
    recipientAddress,
    setRecipientAddress,
    sendAmount,
    setSendAmount,
    sendTransaction,
    loading,
    transactionStatus
}) => (
    <div className="wallet_connected">
        <WalletInfoSection
            account={account}
            balance={balance}
            disconnectWallet={disconnectWallet}
        />
        <WalletActions
            recipientAddress={recipientAddress}
            setRecipientAddress={setRecipientAddress}
            sendAmount={sendAmount}
            setSendAmount={setSendAmount}
            sendTransaction={sendTransaction}
            loading={loading}
            account={account}
        />
        <TransactionStatus status={transactionStatus} />
    </div>
); 
import React from 'react';
import { SendTransactionSection } from './SendTransactionSection';
import { ReceiveSection } from './ReceiveSection';

export const WalletActions = ({
    recipientAddress,
    setRecipientAddress,
    sendAmount,
    setSendAmount,
    sendTransaction,
    loading,
    account
}) => (
    <div className="wallet_actions">
        <SendTransactionSection
            recipientAddress={recipientAddress}
            setRecipientAddress={setRecipientAddress}
            sendAmount={sendAmount}
            setSendAmount={setSendAmount}
            sendTransaction={sendTransaction}
            loading={loading}
        />
        <ReceiveSection account={account} />
    </div>
); 
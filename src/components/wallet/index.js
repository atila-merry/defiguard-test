import React from 'react';
import { useWallet } from '../../hooks/useWallet';
import { useTransaction } from '../../hooks/useTransaction';
import { WalletHeader } from './components/WalletHeader';
import { ConnectWalletSection } from './components/ConnectWalletSection';
import { ConnectedWallet } from './components/ConnectedWallet';
import './index.css';

export const Wallet = () => {
    const {
        web3,
        account,
        balance,
        isConnected,
        loading,
        isMetaMaskInstalled,
        connectWallet,
        disconnectWallet,
        getBalance
    } = useWallet();

    const {
        recipientAddress,
        setRecipientAddress,
        sendAmount,
        setSendAmount,
        transactionStatus,
        loading: transactionLoading,
        sendTransaction
    } = useTransaction(web3, account, getBalance);

    const handleConnectWallet = async () => {
        try {
            await connectWallet();
        } catch (error) {
            console.error('Failed to connect wallet:', error);
        }
    };

    return (
        <div className="wallet_section layout_padding">
            <div className="container">
                <WalletHeader
                    title="ETH Wallet"
                    description="Connect your MetaMask wallet to send and receive ETH"
                />

                <div className="row">
                    <div className="col-md-12">
                        <div className="wallet_box">
                            {!isConnected ? (
                                <ConnectWalletSection
                                    isMetaMaskInstalled={isMetaMaskInstalled}
                                    connectWallet={handleConnectWallet}
                                    loading={loading}
                                />
                            ) : (
                                <ConnectedWallet
                                    account={account}
                                    balance={balance}
                                    disconnectWallet={disconnectWallet}
                                    recipientAddress={recipientAddress}
                                    setRecipientAddress={setRecipientAddress}
                                    sendAmount={sendAmount}
                                    setSendAmount={setSendAmount}
                                    sendTransaction={sendTransaction}
                                    loading={transactionLoading}
                                    transactionStatus={transactionStatus}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Wallet;

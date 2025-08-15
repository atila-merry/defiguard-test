import { useState } from 'react';

export const useTransaction = (web3, account, getBalance) => {
    const [recipientAddress, setRecipientAddress] = useState('');
    const [sendAmount, setSendAmount] = useState('');
    const [transactionStatus, setTransactionStatus] = useState('');
    const [loading, setLoading] = useState(false);

    const sendTransaction = async () => {
        if (!web3 || !account) {
            setTransactionStatus('Please connect your wallet first');
            return;
        }

        if (!recipientAddress || !sendAmount) {
            setTransactionStatus('Please enter recipient address and amount');
            return;
        }

        if (!web3.utils.isAddress(recipientAddress)) {
            setTransactionStatus('Invalid recipient address');
            return;
        }

        try {
            setLoading(true);
            setTransactionStatus('Processing transaction...');

            const amountWei = web3.utils.toWei(sendAmount, 'ether');
            
            const transaction = {
                from: account,
                to: recipientAddress,
                value: amountWei,
                gas: 21000,
            };

            const txHash = await web3.eth.sendTransaction(transaction);
            setTransactionStatus(`Transaction successful! Hash: ${txHash.transactionHash}`);
            
            await getBalance(web3, account);
            
            setRecipientAddress('');
            setSendAmount('');
        } catch (error) {
            console.error('Transaction error:', error);
            setTransactionStatus('Transaction failed: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const clearTransactionStatus = () => {
        setTransactionStatus('');
    };

    return {
        recipientAddress,
        setRecipientAddress,
        sendAmount,
        setSendAmount,
        transactionStatus,
        loading,
        sendTransaction,
        clearTransactionStatus
    };
}; 
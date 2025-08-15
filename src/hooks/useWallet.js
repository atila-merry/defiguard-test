import { useState, useEffect } from 'react';
import Web3 from 'web3';

export const useWallet = () => {
    const [web3, setWeb3] = useState(null);
    const [account, setAccount] = useState('');
    const [balance, setBalance] = useState('0');
    const [isConnected, setIsConnected] = useState(false);
    const [loading, setLoading] = useState(false);

    const isMetaMaskInstalled = () => {
        return typeof window.ethereum !== 'undefined';
    };

    const getBalance = async (web3Instance, accountAddress) => {
        try {
            const balanceWei = await web3Instance.eth.getBalance(accountAddress);
            const balanceEth = web3Instance.utils.fromWei(balanceWei, 'ether');
            setBalance(parseFloat(balanceEth).toFixed(4));
        } catch (error) {
            console.error('Error getting balance:', error);
        }
    };

    const connectWallet = async () => {
        if (!isMetaMaskInstalled()) {
            alert('MetaMask is not installed. Please install MetaMask to use this wallet.');
            return;
        }

        try {
            setLoading(true);
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            
            const web3Instance = new Web3(window.ethereum);
            setWeb3(web3Instance);

            const accounts = await web3Instance.eth.getAccounts();
            if (accounts.length > 0) {
                setAccount(accounts[0]);
                setIsConnected(true);
                await getBalance(web3Instance, accounts[0]);
            }
        } catch (error) {
            console.error('Error connecting to wallet:', error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const disconnectWallet = () => {
        setWeb3(null);
        setAccount('');
        setBalance('0');
        setIsConnected(false);
    };

    useEffect(() => {
        if (window.ethereum) {
            window.ethereum.on('accountsChanged', (accounts) => {
                if (accounts.length === 0) {
                    disconnectWallet();
                } else {
                    setAccount(accounts[0]);
                    if (web3) {
                        getBalance(web3, accounts[0]);
                    }
                }
            });

            window.ethereum.on('chainChanged', () => {
                window.location.reload();
            });
        }

        return () => {
            if (window.ethereum) {
                window.ethereum.removeAllListeners('accountsChanged');
                window.ethereum.removeAllListeners('chainChanged');
            }
        };
    }, [web3]);

    return {
        web3,
        account,
        balance,
        isConnected,
        loading,
        isMetaMaskInstalled,
        connectWallet,
        disconnectWallet,
        getBalance
    };
}; 
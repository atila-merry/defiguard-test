import React from "react";
import "./index.css";

import Header from "../../components/header";
import Wallet from "../../components/wallet";
import Footer from "../../components/footer";

function WalletPage() {
    return (
        <div>
            <div className="header_section">
                <Header />
            </div>
            <Wallet />
            <Footer />
        </div>
    );
}

export default WalletPage;

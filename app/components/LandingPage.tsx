'use client';
import {
    ConnectWallet,
    Wallet,
    WalletDropdown,
    WalletDropdownDisconnect,
    WalletDropdownLink
} from '@coinbase/onchainkit/wallet';
import {
    Address,
    Avatar,
    Name,
    Identity,
    EthBalance,
} from '@coinbase/onchainkit/identity';

export default function LandingPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-blue-600 text-white p-4 text-center font-sans">
            <header className="absolute top-4 right-4">
                <Wallet>
                    <ConnectWallet>
                        <Avatar className="h-6 w-6" />
                        <Name />
                    </ConnectWallet>
                    <WalletDropdown>
                        <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                            <Avatar />
                            <Name />
                            <Address />
                            <EthBalance />
                        </Identity>
                        <WalletDropdownLink icon="wallet" href="https://keys.coinbase.com">
                            Wallet
                        </WalletDropdownLink>
                        <WalletDropdownDisconnect />
                    </WalletDropdown>
                </Wallet>
            </header>

            <h1 className="text-5xl font-bold mb-4">🔵 Based Wishes</h1>
            <p className="text-xl opacity-90 mb-8 max-w-md">
                Get a daily dose of on-chain positivity.
                <br />Built on Base.
            </p>

            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/20">
                <p className="text-lg">👇 Click the button in the Frame 👇</p>
            </div>
        </div>
    );
}

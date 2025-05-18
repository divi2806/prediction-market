"use client"
import { client,contract } from "@/app/client";
import { ConnectButton, lightTheme, useActiveAccount } from "thirdweb/react";
import { tokenContractAddress } from "@/constants/contract";
import { Button } from "./ui/button";
import { useState } from "react";
import { Loader2 } from "lucide-react";

import { prepareContractCall } from "thirdweb";
import { useSendTransaction } from "thirdweb/react";
import { getContract } from "thirdweb";
import { createThirdwebClient } from "thirdweb";


export function Navbar() {
    const chainId = 1115
    const account = useActiveAccount()
    const [isClaiming,setIsClaiming] =useState(false)
    const { mutate: sendTransaction } = useSendTransaction();
    
    const mint = () => {
        // Only proceed if account exists
        if (!account || !account.address) {
            console.error("No account connected");
            return;
        }
        
        setIsClaiming(true);
        
        try {
            const transaction = prepareContractCall({
                contract,
                method: "function mintTo(address to, uint256 amount)",
                params: [account.address, BigInt(40)], // Now we're sure account.address is defined
            });
            
            sendTransaction(transaction, {
                onSuccess: () => {
                    setIsClaiming(false);
                },
                onError: (error) => {
                    console.error("Transaction failed:", error);
                    setIsClaiming(false);
                }
            });
        } catch (error) {
            console.error("Error preparing transaction:", error);
            setIsClaiming(false);
        }
    };
    
    
    
   
    return (
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Simple market</h1>
            <div className="items-center flex gap-2">
                {account && (
                    <Button onClick={mint} disabled={isClaiming}>
                        {isClaiming ? (
                            <div>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                claiming..
                            </div>
                        ) : (
                            'Claim 40 token'
                        )}
                    </Button>
                )}
                <ConnectButton
                 client={client}
                 theme={lightTheme()}
                 detailsButton={{
                    displayBalanceToken:{
                        [chainId]:tokenContractAddress
                    }
                 }}/>
                 
            </div>
        </div>
    )
}
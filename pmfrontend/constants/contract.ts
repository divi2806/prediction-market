import { client } from "@/app/client";
import {
    createThirdwebClient,
    getContract,
  } from "thirdweb";
import { defineChain } from "thirdweb/chains";


export const predictionMarketContractAddress = "0xCa38866393589F79843ab0A906F13116Ae90D2E8";
export const tokenContractAddress = "0x6b353b17940A4CFB1b7B5e4BCB5D7aE47b074906";

export const predictionMarketContract = getContract({
    client: client,
    chain: defineChain(1115),
    address: predictionMarketContractAddress,
  });


  export const tokenContract = getContract({
    client: client,
    chain: defineChain(1115),
    address: tokenContractAddress,
  }); 
// src/client.ts
import { createThirdwebClient } from "thirdweb";
import { getContract } from "thirdweb";
import { defineChain } from "thirdweb";

export const client = createThirdwebClient({
  clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID as string,
});

export const contract = getContract({
  client,
  chain: defineChain(1115),
  address: "0x6b353b17940A4CFB1b7B5e4BCB5D7aE47b074906",
});
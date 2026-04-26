"use client";

import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { defineChain } from "viem";
import { cookieStorage, createStorage, http } from "wagmi";
import { blastSepolia, bscTestnet, sepolia } from "wagmi/chains";

const projectId = "b542473327f0ce56ab094e25960b401f";

// Define custom hardhat chain to match local node
const hardhatChain = defineChain({
	id: 31337,
	name: "Hardhat",
	nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
	rpcUrls: {
		default: {
			http: ["http://127.0.0.1:8545"],
		},
	},
});

const supportedChains = [
	hardhatChain,
	sepolia,
	bscTestnet,
	blastSepolia,
] as const;
const transports = supportedChains.reduce<
	Record<number, ReturnType<typeof http>>
>((obj, chain) => {
	if (chain.id === 31337) {
		obj[chain.id] = http("http://127.0.0.1:8545");
	} else {
		obj[chain.id] = http();
	}
	return obj;
}, {});
export const config = getDefaultConfig({
	appName: "WalletConnection",
	projectId,
	chains: supportedChains,
	ssr: true,
	storage: createStorage({
		storage: cookieStorage,
	}),
	transports,
});

export { hardhatChain };

"use client";

import {
	useAccountModal,
	useChainModal,
	useConnectModal,
} from "@rainbow-me/rainbowkit";
import { useEffect, useRef } from "react";
import { useAccount, useDisconnect } from "wagmi";

export const ConnectBtn = () => {
	const { isConnecting, address, isConnected, chain } = useAccount();

	const { openConnectModal } = useConnectModal();
	const { openAccountModal } = useAccountModal();
	const { openChainModal } = useChainModal();
	const { disconnect } = useDisconnect();

	const isMounted = useRef(false);

	useEffect(() => {
		isMounted.current = true;
	}, []);

	if (!isConnected) {
		return (
			<button
				className="btn"
				disabled={isConnecting}
				onClick={async () => {
					// Disconnecting wallet first because sometimes when is connected but the user is not connected
					if (isConnected) disconnect();
					openConnectModal?.();
				}}
				type="button"
			>
				{isConnecting ? "Connecting..." : "Connect your wallet"}
			</button>
		);
	}
	console.log({ chain });
	if (isConnected && !chain) {
		return (
			<button className="btn" onClick={openChainModal} type="button">
				Wrong network
			</button>
		);
	}

	return (
		<div className="flex w-full max-w-5xl items-center justify-between">
			<button
				className="flex cursor-pointer items-center justify-center gap-x-2 rounded-xl border border-neutral-700 bg-neutral-800/30 px-4 py-2 font-bold font-mono"
				onClick={async () => openAccountModal?.()}
				type="button"
			>
				<span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full">
					{address?.slice(2, 4).toUpperCase() || "??"}
				</span>
				<p>Account</p>
			</button>
			<button className="btn" onClick={openChainModal} type="button">
				Switch Networks
			</button>
		</div>
	);
};

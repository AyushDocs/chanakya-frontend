"use client";

import { darkTheme, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cookieToInitialState, WagmiProvider } from "wagmi";
import { config, hardhatChain } from "@/lib/config";
import { TRPCReactProvider } from "@/trpc/react";

const queryClient = new QueryClient();

type Props = {
	children: React.ReactNode;
	cookie?: string | null;
};

export default function Providers({ children, cookie }: Props) {
	const initialState = cookieToInitialState(config, cookie);
	return (
		<WagmiProvider config={config} initialState={initialState}>
			<QueryClientProvider client={queryClient}>
				<RainbowKitProvider
					initialChain={hardhatChain}
					theme={darkTheme({
						accentColor: "#0E76FD",
						accentColorForeground: "white",
						borderRadius: "large",
						fontStack: "system",
						overlayBlur: "small",
					})}
				>
					<TRPCReactProvider>{children}</TRPCReactProvider>
				</RainbowKitProvider>
			</QueryClientProvider>
		</WagmiProvider>
	);
}

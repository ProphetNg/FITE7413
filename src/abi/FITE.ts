export const FITE_ADDRESS = '0x20a0e8a647c7e3a72cb6e88a545a53d969da91a8';

export const FITE_ABI = [
  {
    constant: true,
    inputs: [{ name: "_owner", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "balance", type: "uint256" }],
    type: "function",
  },
] as const;

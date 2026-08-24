export type WalletProviderKind =
  'authentication' | 'embedded-signer' | 'smart-account' | 'bundler' | 'paymaster' | 'recovery';

export interface UserOperationRequest {
  chainId: number;
  sender: string;
  calls: readonly WalletCall[];
}

export interface WalletCall {
  target: string;
  value: bigint;
  data: string;
}

export interface UserControlledWallet {
  address: string;
  accountType: 'eoa' | 'sca' | 'msca';
  signUserOperation(request: UserOperationRequest): Promise<string>;
}

export interface WalletProviderCapabilities {
  provider: string;
  supportedAccountTypes: readonly UserControlledWallet['accountType'][];
  supportsUserControlledSigning: boolean;
  supportsBatchCalls: boolean;
  supportsRecoveryRotation: boolean;
}

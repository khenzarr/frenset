export type FrensetEnvironment = 'testnet' | 'mainnet';

export interface FrensetConfig {
  environment: FrensetEnvironment;
  chainId: number;
  rpcHttpUrl: string;
  rpcWsUrl: string;
  explorerUrl: string;
  usdcAddress: string;
}

export const ARC_TESTNET_CHAIN_ID = 5_042_002;
export const ARC_TESTNET_USDC_ADDRESS = '0x3600000000000000000000000000000000000000';
export const ARC_USDC_ERC20_DECIMALS = 6;
export const ARC_NATIVE_GAS_DECIMALS = 18;

function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function requiredUrl(
  name: string,
  value: string | undefined,
  protocols: readonly string[],
): string {
  const raw = required(name, value);
  let url: URL;

  try {
    url = new URL(raw);
  } catch {
    throw new Error(`${name} must be a valid URL`);
  }

  if (!protocols.includes(url.protocol)) {
    throw new Error(`${name} must use one of: ${protocols.join(', ')}`);
  }

  return raw;
}

function requiredAddress(name: string, value: string | undefined): string {
  const address = required(name, value);
  if (!/^0x[0-9a-fA-F]{40}$/.test(address)) {
    throw new Error(`${name} must be a 20-byte hexadecimal address`);
  }

  return address;
}

export function loadConfig(env: NodeJS.ProcessEnv): FrensetConfig {
  const environment = (env.FRENSET_ENV ?? 'testnet') as FrensetEnvironment;

  if (environment !== 'testnet' && environment !== 'mainnet') {
    throw new Error(`Unsupported FRENSET_ENV: ${environment}`);
  }

  if (environment === 'mainnet') {
    throw new Error(
      'Arc Mainnet configuration is unavailable until official network values are published',
    );
  }

  const chainId = Number(env.FRENSET_CHAIN_ID ?? ARC_TESTNET_CHAIN_ID);
  if (!Number.isSafeInteger(chainId) || chainId <= 0) {
    throw new Error('FRENSET_CHAIN_ID must be a positive integer');
  }

  const expectedChainId = ARC_TESTNET_CHAIN_ID;
  if (chainId !== expectedChainId) {
    throw new Error(`Arc ${environment} must use chain ID ${expectedChainId}`);
  }

  return {
    environment,
    chainId,
    rpcHttpUrl: requiredUrl('FRENSET_RPC_HTTP_URL', env.FRENSET_RPC_HTTP_URL, ['http:', 'https:']),
    rpcWsUrl: requiredUrl('FRENSET_RPC_WS_URL', env.FRENSET_RPC_WS_URL, ['ws:', 'wss:']),
    explorerUrl: requiredUrl('FRENSET_EXPLORER_URL', env.FRENSET_EXPLORER_URL, ['http:', 'https:']),
    usdcAddress: requiredAddress('FRENSET_USDC_ADDRESS', env.FRENSET_USDC_ADDRESS),
  };
}

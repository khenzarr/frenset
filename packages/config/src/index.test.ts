import assert from 'node:assert/strict';
import test from 'node:test';

import {
  ARC_NATIVE_GAS_DECIMALS,
  ARC_TESTNET_CHAIN_ID,
  ARC_TESTNET_USDC_ADDRESS,
  ARC_USDC_ERC20_DECIMALS,
  loadConfig,
} from './index.ts';

const validEnvironment = {
  FRENSET_ENV: 'testnet',
  FRENSET_CHAIN_ID: String(ARC_TESTNET_CHAIN_ID),
  FRENSET_RPC_HTTP_URL: 'https://rpc.testnet.arc.io',
  FRENSET_RPC_WS_URL: 'wss://rpc.testnet.arc.io',
  FRENSET_EXPLORER_URL: 'https://testnet.arcscan.app',
  FRENSET_USDC_ADDRESS: ARC_TESTNET_USDC_ADDRESS,
};

function expectFailure(changes: Record<string, string | undefined>, message: RegExp): void {
  assert.throws(() => loadConfig({ ...validEnvironment, ...changes }), message);
}

test('accepts valid Arc Testnet configuration and unit constants', () => {
  const config = loadConfig(validEnvironment);

  assert.equal(config.environment, 'testnet');
  assert.equal(config.chainId, ARC_TESTNET_CHAIN_ID);
  assert.equal(config.usdcAddress, ARC_TESTNET_USDC_ADDRESS);
  assert.equal(ARC_USDC_ERC20_DECIMALS, 6);
  assert.equal(ARC_NATIVE_GAS_DECIMALS, 18);
});

test('rejects a missing required variable', () => {
  const missingHttpUrl = { ...validEnvironment };
  delete missingHttpUrl.FRENSET_RPC_HTTP_URL;

  assert.throws(
    () => loadConfig(missingHttpUrl),
    /Missing required environment variable: FRENSET_RPC_HTTP_URL/,
  );
});

test('rejects a malformed RPC URL', () => {
  expectFailure({ FRENSET_RPC_HTTP_URL: 'not-a-url' }, /FRENSET_RPC_HTTP_URL must be a valid URL/);
  expectFailure(
    { FRENSET_RPC_HTTP_URL: 'wss://wrong-protocol.example' },
    /FRENSET_RPC_HTTP_URL must use/,
  );
});

test('rejects a malformed explorer URL', () => {
  expectFailure(
    { FRENSET_EXPLORER_URL: 'arcscan.test' },
    /FRENSET_EXPLORER_URL must be a valid URL/,
  );
  expectFailure({ FRENSET_EXPLORER_URL: 'ftp://arcscan.test' }, /FRENSET_EXPLORER_URL must use/);
});

test('rejects a malformed USDC address', () => {
  expectFailure(
    { FRENSET_USDC_ADDRESS: '0x1234' },
    /FRENSET_USDC_ADDRESS must be a 20-byte hexadecimal address/,
  );
});

test('rejects the wrong Testnet chain ID', () => {
  expectFailure(
    { FRENSET_CHAIN_ID: '1' },
    new RegExp(`Arc testnet must use chain ID ${ARC_TESTNET_CHAIN_ID}`),
  );
});

test('fails closed for attempted Mainnet configuration', () => {
  expectFailure({ FRENSET_ENV: 'mainnet' }, /Arc Mainnet configuration is unavailable/);
});

test('rejects unsupported environments instead of accepting another network', () => {
  expectFailure({ FRENSET_ENV: 'mainnet-beta' }, /Unsupported FRENSET_ENV: mainnet-beta/);
  expectFailure({ FRENSET_ENV: 'production' }, /Unsupported FRENSET_ENV: production/);
});

test('does not accept cross-environment chain or endpoint values', () => {
  expectFailure(
    { FRENSET_ENV: 'mainnet', FRENSET_CHAIN_ID: String(ARC_TESTNET_CHAIN_ID) },
    /Arc Mainnet configuration is unavailable/,
  );
  expectFailure({ FRENSET_CHAIN_ID: '1' }, /Arc testnet must use chain ID/);
});

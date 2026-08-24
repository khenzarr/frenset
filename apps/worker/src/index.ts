import { loadConfig } from '@frenset/config';

const config = loadConfig(process.env);

console.log(`Frenset worker foundation ready for ${config.environment} (chain ${config.chainId}).`);

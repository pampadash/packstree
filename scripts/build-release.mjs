import {readFileSync} from 'node:fs';import {spawnSync} from 'node:child_process';import {resolve} from 'node:path';import {releaseConfig,prepareProduction} from './production-site.mjs';
const config=JSON.parse(readFileSync('release-config.json','utf8'));const version=JSON.parse(readFileSync('package.json','utf8')).version;releaseConfig(config,version);
// Invoca o npm já instalado, sem shell.
const npm=process.env.npm_execpath;if(!npm)throw Error('Execute npm run build:release.');
const r=spawnSync(process.execPath,[npm,'run','validate:full'],{stdio:'inherit'});if(r.error||r.status!==0)throw Error('Validação integral falhou.');
prepareProduction('dist',config,version);
const check=spawnSync(process.execPath,[resolve('scripts/check-release.mjs')],{stdio:'inherit'});if(check.error||check.status!==0)throw Error('Gate técnico de produção falhou.');

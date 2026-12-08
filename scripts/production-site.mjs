// Configuração de produção é uma declaração de evidências, não certificação jurídica.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
export const pages=['index.html','termos/index.html','privacidade/index.html','cookies/index.html'];
const hash=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const description=['Organize, confira e exporte pacotes de entrega. Cada entrega, em seu devido lugar.','Termos de Uso do PACKSTREE — condições de utilização.','Política de Privacidade do PACKSTREE — dados locais, rede e direitos.','Cookies e armazenamento do PACKSTREE — preferências e mecanismos técnicos.'];
const pending='MINUTA PARA REVISÃO · NÃO VIGENTE. Sem autorização de publicação.';
const network='A hospedagem de produção permanece indefinida. Metadados de rede poderão ser tratados pelo provedor; as condições deverão ser revisadas antes da publicação.';
const validText=(v,min)=>typeof v==='string'&&v.trim().length>=min&&v.length<=6000&&!/[<>]/.test(v);
export function releaseConfig(c,version){
 if(version!=='1.0.0'||!c||c.provider!=='cloudflare-pages'||!['staticOnly','zeroCostConfirmed','privacyReviewed','legalApproved','browserValidated','publishAuthorized'].every(k=>c[k]===true)||!/^https:\/\/github\.com\/pampadash\/packstree\/actions\/runs\/\d+$/.test(c.ciRun??'')||!validText(c.privacyStatement,60))throw Error('Evidências de lançamento incompletas. Não publique a prévia.');
 const base=new URL(c.base);if(base.protocol!=='https:'||!/^([a-z0-9](?:[a-z0-9-]*[a-z0-9])?)\.pages\.dev$/.test(base.hostname)||base.pathname!=='/'||base.username||base.password||base.port||base.search||base.hash)throw Error('Origem Pages de produção inválida.');
 return base;
}
export function headers(){return "/*\n  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; connect-src 'self'; frame-src 'none'; worker-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: DENY\n  Referrer-Policy: no-referrer\n  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()\n/404.html\n  X-Robots-Tag: noindex\n";}
export function renderPage(h,i,base,c){
 const canonical=new URL(pages[i].replace(/index\.html$/,''),base).href;
 if(!h.includes('name="robots" content="noindex,nofollow"')||/rel="canonical"|property="og:url"/.test(h))throw Error('Página não é prévia original');
 h=h.replace('content="noindex,nofollow"','content="index,follow"').replace(' · Prévia</title>','</title>').replace(/(<meta name="description" content=")[^"]*(")/,'$1'+esc(description[i])+'$2');
 if(i){const ending='Minuta para revisão, sem vigência até publicação autorizada.';if(!h.includes(pending)||!h.includes(ending))throw Error('Marcadores jurídicos divergentes');h=h.replace(pending,'Versão 1.0.0 · Vigência a partir da publicação oficial.').replace(ending,'Versão 1.0.0, vigente a partir da publicação oficial.').replace('Responsável proposto:','Responsável:');}
 if(i===2){if(!h.includes(network))throw Error('Marcador de rede divergente');h=h.replace(network,()=>esc(c.privacyStatement));}
 if(i===3)h=h.replace('A infraestrutura de hospedagem será avaliada antes do lançamento.','A infraestrutura Cloudflare Pages pode utilizar mecanismos técnicos de entrega e segurança.').replace('caso seja selecionada. A configuração de produção precisa ser confirmada.','para informações sobre os mecanismos técnicos do provedor.');
 const title=h.match(/<title>([^<]+)<\/title>/)?.[1];if(!title||/noindex|NÃO VIGENTE|MINUTA PARA REVISÃO/i.test(h))throw Error('Marcador de prévia remanescente');
 const meta=`<link rel="canonical" href="${canonical}"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description[i])}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${new URL('og.png',base).href}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">`;
 return h.replace('</head>',meta+'</head>');
}
const root=new Set([...pages,'404.html','packstree.svg','favicon.svg','og.png','legal.css','base.css','packstree.css','reveal.js','robots.txt','sitemap.xml','llms.txt','_headers','src/hero.mjs','src/history-model.mjs','src/history.mjs','src/main.mjs','src/package.mjs','src/templates.mjs']);
export function files(dir){const found=[];function walk(path,prefix=''){for(const e of readdirSync(path,{withFileTypes:true})){const name=prefix+e.name;if(e.isDirectory())walk(resolve(path,e.name),name+'/');else if(e.isFile()){if(!root.has(name))throw Error('Arquivo inesperado: '+name);if(readFileSync(resolve(path,e.name)).length>25*1024*1024)throw Error('Arquivo excessivo');found.push(name);}else throw Error('Entrada não regular');}}walk(dir);if(found.length>1000)throw Error('Distribuição excessiva');return found;}
export function prepareProduction(dir,c,version){const base=releaseConfig(c,version);const list=files(dir);for(const f of root)if(!list.includes(f))throw Error('Artefato ausente: '+f);
 if(hash(resolve(dir,'packstree.svg'))!=='1b0f5653d00d329457694c662881baab0c2e13241c413b49e4b1c151dd783e03'||hash(resolve(dir,'og.png'))!=='a2449248aea2185000a50b31cd894b3d65b2137d48c5a1f745b11dde232bfc9f')throw Error('Identidade ou OG não conferidos');
 const urls=pages.map(p=>new URL(p.replace(/index\.html$/,''),base).href);const output=pages.map((p,i)=>renderPage(readFileSync(resolve(dir,p),'utf8'),i,base,c));
 for(const [i,p] of pages.entries())writeFileSync(resolve(dir,p),output[i]);
 writeFileSync(resolve(dir,'_headers'),headers());writeFileSync(resolve(dir,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+new URL('sitemap.xml',base).href+'\n');writeFileSync(resolve(dir,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'  <url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>\n');writeFileSync(resolve(dir,'llms.txt'),'# PACKSTREE — PACOTES DE ENTREGA\n\n> Composição local de pacotes ZIP e verificação de integridade. Não comprova autoria, entrega ou aceite.\n\n## Páginas públicas\n'+urls.map((u,i)=>'- ['+description[i]+']('+u+')').join('\n')+'\n');console.log('SEO e artefatos de produção preparados. Nenhum upload realizado.');}

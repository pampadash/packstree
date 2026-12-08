# PACKSTREE — PACOTES DE ENTREGA

Candidato 1.0.0 (RC1), sem dependências npm. Identidade e slogan aprovados. Arquitetura estática, local-first, sem backend, autenticação, PWA ou envio de arquivos para servidor.

## Executar
Node.js 22+ (24 recomendado). `npm install --no-audit --no-fund`, `npm run validate`, `npm run dev`. Abra http://127.0.0.1:5173/. O servidor local compila ao iniciar; reinicie após editar. A distribuição estática em dist permanece não indexável e não está autorizada para publicação.

## Recursos
- Identificação, revisão declarada, instruções, seleção de arquivos/pastas e caminhos editáveis.
- ZIP32 STORE (sem compressão) com `_PACKSTREE/LEIA-ME.txt` e `_PACKSTREE/manifesto.json`. SHA-256 por arquivo, CRC32 e hash do manifesto exibido.
- Verificação estrita do ZIP produzido pelo PACKSTREE, com relatório de ausentes, extras, divergentes e íntegros. Hash externo opcional; sem ele não há autenticação do manifesto. Não extrai arquivos no disco nem executa seu conteúdo.
- Histórico IndexedDB de metadados, 10 grupos ativos e 10 na lixeira, 10 revisões por grupo, limite agregado de 4 MiB. Exportação individual do manifesto, backup JSON integral e ficha de entrega diagramada para impressão nativa (Salvar como PDF). O ZIP e seus bytes não são persistidos. Rascunho em memória; recarregar perde seleção.
- Tema claro/escuro/automático, abertura em quatro capítulos, animações pontuais e movimento reduzido. Sem fontes externas.

## Limites e segurança
100 arquivos selecionados, 64 MiB incluindo instruções, caminhos NFC compatíveis com Windows, nomes reservados e colisões recusados. ZIP de verificação até 65 MiB. Arquivos são lidos em memória; não usar como ferramenta para pacotes grandes. ZIPs comprimidos, criptografados, com descritores de dados ou estruturas externas não são suportados. Não inclui antivírus ou certificação de conteúdo. Datas são declaradas pelo relógio local; hashes não comprovam autoria, aceite, entrega ou anterioridade. Não há criptografia. Compartilhamento externo manual.

## Validação
28 testes Node passaram e ZIP sintético passou em `unzip -t`. O acesso Chromium a localhost neste ambiente foi bloqueado (ERR_BLOCKED_BY_ADMINISTRATOR). Interface, IndexedDB, impressão e fluxo real de download dependem de homologação no Windows. Não confundir build estático com teste funcional de navegador. Nenhum serviço pago, repositório ou deploy criado.

## Próximas etapas
Homologação do candidato no Windows, testes em origem real de backup/IndexedDB e impressão, aprovação dos documentos institucionais e hospedagem, repositório e CI antes de lançamento autorizado. Consulte docs/PUBLICACAO.md.

## Identidade 0.2.0
Slogan aprovado: Cada entrega, em seu devido lugar. Segunda linha: PACOTES DE ENTREGA. SVG oficial preservado integralmente. Narrativa de 760svh com 720° de rotação, entrada vertical e arco lateral direita–esquerda–direita; camadas de árvore, manifesto e ZIP. Sem novas dependências.

## Versão 0.3.0

Cinco modelos de diretórios, seleção de pasta de destino para os próximos arquivos, histórico agrupado com até dez revisões vinculadas ao hash anterior, lixeira por grupo, backup com validação de manifesto/hash e substituição atômica condicionada à confirmação e à ausência de mudança concorrente. Os registros legados são normalizados sem modificar os manifestos. O vínculo de revisão é local ao histórico, não integra o ZIP. A ficha de entrega A4 usa impressão nativa (não gera PDF por biblioteca). A hero possui marca maior, profundidade variável, camadas secundárias e animações sincronizadas ao scroll, navbar mais estreita e CTAs espaçados. Testes visuais isolados em 1366×768, 390×844 e 320×568; seleção de modelo e destino verificada, sem estouro horizontal. O Chromium bloqueou navegação real; IndexedDB e impressão precisam de teste no Windows.

## Candidato 1.0.0
Navbar de largura intrínseca (aprox. 655 px em desktop testado), sem espaço livre forçado, duas linhas em mobile. Hero e formatos de dados preservados. Minutas institucionais e SEO, gate de produção, CI manual. Nenhum serviço externo ou dependência npm.

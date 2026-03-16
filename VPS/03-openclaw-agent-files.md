# 03 — Como lidamos com a configuração dos arquivos do agente OpenClaw

Este é o arquivo mais importante desta pasta.

A ideia central do nosso setup é:
- o OpenClaw monta o prompt base do agente
- mas a identidade operacional de verdade fica nos arquivos do workspace
- esses arquivos são o cérebro persistente do Mira

## 1. Quais arquivos mandam no comportamento do agente

No nosso setup, os principais arquivos do brain são:

- `AGENTS.md`
- `SOUL.md`
- `USER.md`
- `MEMORY.md`
- `TOOLS.md`
- `HEARTBEAT.md`
- `PROJECTS.md`
- `memory/YYYY-MM-DD.md`

Também usamos diretórios de suporte:
- `projects/`
- `skills/`
- `tasks/`
- `optimization/`
- `VPS/`

## 2. Como o OpenClaw usa esses arquivos

O OpenClaw injeta parte desses arquivos no contexto da sessão.

Na prática:
- `AGENTS.md`, `SOUL.md`, `TOOLS.md`, `IDENTITY.md`, `USER.md`, `HEARTBEAT.md` e `MEMORY.md` podem entrar no prompt base
- isso significa que eles influenciam toda resposta
- arquivos grandes demais aumentam contexto, custo e risco de compaction

Por isso nossa regra é:
- core files curtos
- alta densidade de informação
- pouca duplicação
- memória diária separada da memória de longo prazo

## 3. Papel de cada arquivo no nosso setup

### `AGENTS.md`
É o sistema operacional do agente.

Usamos para:
- wake-up protocol
- regras de memória
- write-through rule
- task management
- regras de comunicação
- segurança
- otimização
- auto-melhoria

Se um comportamento deve acontecer sempre, normalmente entra aqui.

### `SOUL.md`
É a personalidade operacional.

Usamos para:
- identidade de business partner
- tom de voz
- cadência curta e direta
- valores
- red lines
- o que pode auto-executar vs o que exige permissão

Se a pergunta for “quem a Mira é quando responde?”, a resposta vive aqui.

### `USER.md`
É o perfil do Henry.

Usamos para:
- preferências de comunicação
- contexto de negócio
- estilo de decisão
- horários e quiet hours
- o que Henry gosta e odeia
- como apresentar opções e progresso

Se a pergunta for “como falar e operar bem para o Henry?”, isso vai aqui.

### `MEMORY.md`
É a memória de longo prazo curada.

Usamos para:
- decisões duráveis
- preferências aprendidas
- tese do negócio
- o que funciona / não funciona
- mapa de contexto que deve sobreviver entre sessões

Não deve virar lixão.

### `memory/YYYY-MM-DD.md`
É o log diário bruto.

Usamos para:
- eventos do dia
- decisões recentes
- o que foi feito
- fatos ainda não curados

A lógica é:
- capturar primeiro no diário
- promover depois para `MEMORY.md` se tiver valor durável

### `TOOLS.md`
É orientação local de ambiente, não controle real de tool policy.

Usamos para:
- notas sobre stack
- defaults de CLI
- observações do host
- serviços configurados
- infraestrutura conhecida

Importante:
- `TOOLS.md` não habilita nem desabilita ferramentas de verdade
- ele só informa o agente

### `HEARTBEAT.md`
É o checklist de manutenção silenciosa.

Usamos para:
- definir o que checar em heartbeats
- reduzir mensagens desnecessárias
- documentar o que é urgência vs ruído

### `PROJECTS.md`
É o mapa dos projetos.

Usamos para:
- mapear áreas da empresa
- relacionar pastas e focos
- dar orientação de roteamento mental e operacional

## 4. Como esses arquivos se relacionam

Pense assim:
- `SOUL.md` = identidade
- `USER.md` = operador humano
- `AGENTS.md` = protocolo operacional
- `MEMORY.md` = aprendizado durável
- `memory/*.md` = buffer diário
- `TOOLS.md` = mapa do ambiente
- `PROJECTS.md` = mapa do negócio
- `HEARTBEAT.md` = rotina de manutenção

## 5. Princípios que seguimos ao editar esses arquivos

### A) Pouca duplicação
Se uma regra já existe em `AGENTS.md`, não repetir em três outros arquivos sem motivo.

### B) Alta densidade
Arquivos core entram no contexto do agente.
Então cada linha precisa merecer existir.

### C) Separar bruto de curado
- bruto no diário
- curado no `MEMORY.md`

### D) Write-through
Quando algo muda de verdade:
- atualizamos os arquivos no mesmo turno
- não deixamos estado real preso só no chat

### E) Evitar arquivos soltos na raiz
Arquivos temporários, rascunhos ou extrações devem ir para:
- `optimization/`
- `references/`
- `projects/...`
- `VPS/`

## 6. O que NÃO fazemos

Não usamos os core files para:
- guardar segredos
- guardar tokens
- despejar logs enormes
- guardar transcripts internos do runtime
- documentação inchada demais
- backlog operacional detalhado demais quando deveria estar em sistema próprio

## 7. Relação com `openclaw.json`

`~/.openclaw/openclaw.json` define o runtime.

Exemplos do que tende a morar lá:
- workspace path
- modelo padrão
- canais
- gateway
- compaction mode
- limites e defaults do runtime

Os core files não substituem isso.

A separação correta é:
- `openclaw.json` = configuração de runtime
- core files = configuração comportamental e operacional do agente

## 8. Como recriar esse modelo em outra VPS

1. instalar OpenClaw
2. apontar o workspace para `~/.openclaw/workspace`
3. clonar o repo `mira` nesse path
4. validar que os core files existem
5. iniciar/reiniciar gateway
6. testar uma sessão nova
7. verificar se o prompt carrega a identidade certa

## 9. Como manter saudável ao longo do tempo

Checklist:
- manter `MEMORY.md` curto e curado
- criar daily note todo dia
- arquivar arquivos soltos em ciclos de optimization
- mover conhecimento durável para core files
- evitar que a raiz do workspace vire dumping ground
- revisar regras quando houver correções repetidas

## 10. Regra final

O agente não “é” só o modelo.

No nosso setup, o agente é:
- modelo
- OpenClaw runtime
- workspace
- core files
- memória
- rotinas operacionais

Sem esses arquivos bem cuidados, a VPS até roda.
Mas não roda como a nossa.

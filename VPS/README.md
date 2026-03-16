# VPS — como recriar uma VPS igual à nossa

Esta pasta documenta o setup real da nossa VPS do Mira brain.

Objetivo:
- permitir recriar uma máquina nova com a mesma estrutura
- explicar o que fica no `mira` repo vs o que fica fora dele
- documentar como lidamos com OpenClaw, workspace, core files, git, skills e operação
- reduzir setup tribal / conhecimento preso em chat

Contexto importante:
- boa parte das dependências foi instalada pelo setup do `agent-flywheel.com`
- então este guia não assume que tudo foi instalado manualmente do zero
- ele separa o que veio do flywheel, o que é OpenClaw, e o que é nossa camada operacional

## Visão geral da máquina

Camadas:
1. servidor Ubuntu
2. runtime base de dev/CLI
3. OpenClaw em `~/.openclaw`
4. workspace do agente em `~/.openclaw/workspace`
5. git privado do `mira` apontando para esse workspace
6. skills, docs, memória e projetos operando dentro do workspace

## Estrutura principal

- `~/.openclaw/openclaw.json`
  - config do runtime/gateway/canais/modelos
  - não deve ir para o repo do brain

- `~/.openclaw/credentials/`
  - tokens, credenciais e estado sensível
  - não deve ir para o repo do brain

- `~/.openclaw/agents/main/`
  - estado do agente principal, sessões e arquivos internos gerados pelo runtime
  - não deve ir para o repo do brain

- `~/.openclaw/workspace/`
  - cérebro operacional versionado no repo `mira`
  - aqui ficam core files, memória, projetos, skills locais e documentação operacional

## Ordem recomendada para recriar

Leia nesta ordem:
1. `01-server-bootstrap.md`
2. `02-openclaw-layout.md`
3. `03-openclaw-agent-files.md`
4. `04-git-backup-and-secrets.md`
5. `05-operations-checklist.md`

## O que é “igual à nossa” na prática

Não significa clonar literalmente todos os arquivos internos do host.

Significa reproduzir:
- Ubuntu + CLI base funcional
- OpenClaw instalado e rodando por systemd
- workspace em `~/.openclaw/workspace`
- repo `mira` clonado nesse workspace
- core files do agente carregados no prompt
- canal principal configurado
- modelo principal configurado
- rotina de git backup + memória + skills locais

## Regra operacional

O repo `mira` guarda cérebro e operação.

O diretório `~/.openclaw/` guarda runtime, credenciais e estado local da máquina.

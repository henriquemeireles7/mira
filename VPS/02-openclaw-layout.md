# 02 — Layout do OpenClaw na nossa máquina

Este arquivo separa claramente o que é runtime local do que é cérebro versionado.

## Regra principal

Temos duas zonas:

### A) Runtime local — `~/.openclaw/`
Guarda:
- config do OpenClaw
- credenciais
- sessões
- logs
- estado local do gateway
- arquivos internos do agente

### B) Brain versionado — `~/.openclaw/workspace/`
Guarda:
- core files
- memória
- projetos
- skills locais
- documentação operacional
- tarefas e contexto do negócio

## O que fica em `~/.openclaw/`

Exemplos de caminhos reais:
- `~/.openclaw/openclaw.json`
- `~/.openclaw/credentials/`
- `~/.openclaw/agents/main/`
- `~/.openclaw/logs/`
- `~/.openclaw/memory/main.sqlite`
- `~/.openclaw/devices/`
- `~/.openclaw/cron/`

Esses arquivos pertencem mais à máquina do que ao cérebro.

## O que fica em `~/.openclaw/workspace/`

Exemplos de caminhos reais:
- `AGENTS.md`
- `SOUL.md`
- `USER.md`
- `MEMORY.md`
- `TOOLS.md`
- `HEARTBEAT.md`
- `PROJECTS.md`
- `memory/`
- `optimization/`
- `projects/`
- `skills/`
- `tasks/`
- agora também `VPS/`

Esses arquivos pertencem ao brain e devem ser os principais candidatos a versionamento.

## O que vai para git

Vai para git privado:
- core files
- memória não sensível
- docs operacionais
- skills locais
- estrutura de projetos
- arquivos de planejamento

## O que não deve ir para git

Não versionar:
- `~/.openclaw/openclaw.json`
- `~/.openclaw/credentials/`
- `~/.openclaw/agents/main/sessions/`
- tokens
- segredos
- dumps sensíveis
- qualquer estado interno específico da máquina

## Por que separar assim

Porque são problemas diferentes:

### Runtime local
- depende do host
- muda com instalações, serviços, auth, sockets, systemd
- pode conter segredos

### Brain versionado
- precisa sobreviver entre sessões
- precisa ser portátil
- precisa ser legível
- precisa funcionar como memória e sistema operacional do agente

## Quando mover algo para o workspace

Colocar no workspace quando o arquivo for:
- instrução operacional durável
- contexto de negócio
- memória curada
- documentação de processo
- skill local
- plano / visão / tasks de projeto

## Quando deixar fora do workspace

Deixar fora quando o arquivo for:
- credencial
- config com segredo
- log bruto do runtime
- transcript interno de sessão
- estado efêmero do gateway
- artefato de máquina sem valor durável

## Resumo curto

Se o arquivo responde “como o Mira pensa, opera e lembra”, tende a morar no workspace.

Se responde “como esta máquina autentica, roda e persiste estado interno do runtime”, tende a morar em `~/.openclaw/`.

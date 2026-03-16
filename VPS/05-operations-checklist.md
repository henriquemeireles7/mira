# 05 — Checklist operacional para subir outra VPS igual

Use este checklist no dia da migração ou da recriação.

## Infra base

- [ ] Ubuntu provisionado
- [ ] SSH funcionando
- [ ] usuário com sudo
- [ ] git instalado
- [ ] Node funcional
- [ ] Python 3 funcional
- [ ] sqlite3 funcional

## Bootstrap de ferramentas

- [ ] setup do `agent-flywheel.com` executado
- [ ] CLIs principais disponíveis (`git`, `gh`, `jq`, `rg`, `tmux`, `claude`, `br`)
- [ ] fallback mental: se `fd` não existir, usar `find`

## OpenClaw

- [ ] OpenClaw instalado
- [ ] `openclaw status` responde
- [ ] gateway ativo
- [ ] serviço systemd do gateway ativo
- [ ] docs locais do OpenClaw acessíveis

## Workspace / brain

- [ ] workspace em `~/.openclaw/workspace`
- [ ] repo `mira` clonado nesse path
- [ ] core files presentes
- [ ] pasta `memory/` presente
- [ ] pasta `projects/` presente
- [ ] pasta `skills/` presente

## Configuração do agente

- [ ] runtime aponta para o workspace certo
- [ ] modelo principal configurado
- [ ] canal principal configurado
- [ ] sessões novas carregam a identidade certa
- [ ] o agente responde com a persona correta

## Segurança / backup

- [ ] credenciais não foram commitadas no repo
- [ ] git remoto privado configurado
- [ ] push do workspace funcionando
- [ ] segredos tratados fora do repo

## Validação final

Rodar:

```bash
openclaw status
openclaw gateway status
openclaw logs --plain --limit 100
```

Testar também:
- abrir uma sessão nova
- confirmar que o agente conhece o contexto base
- confirmar que o canal principal envia e recebe

## Definição de pronto

A nova VPS está “igual à nossa” quando:
- o runtime está estável
- o workspace é o repo `mira`
- os core files governam o comportamento do agente
- o canal principal funciona
- o backup git funciona
- não há segredos vazando no repo

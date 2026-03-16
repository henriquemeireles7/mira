# 01 — Server bootstrap

Este é o caminho recomendado para subir uma VPS nova parecida com a nossa.

## 1. Base do servidor

Assumimos:
- Ubuntu recente
- acesso SSH funcionando
- usuário com sudo
- git instalado ou instalável

Checklist mínimo:
- atualizar pacotes do sistema
- instalar git, curl, jq, ripgrep, tmux
- instalar Node via nvm ou garantir Node compatível com OpenClaw
- garantir Python 3 e sqlite3 para projetos locais

Exemplo de base:

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl jq ripgrep tmux build-essential
```

## 2. Agent Flywheel primeiro

No nosso caso, o `agent-flywheel.com` instalou a maior parte das dependências e ferramentas úteis.

Então, se a meta for recriar uma máquina como a nossa, a ordem recomendada é:
1. provisionar Ubuntu
2. rodar o setup do agent flywheel
3. só depois completar o que faltar manualmente

Por quê:
- reduz setup manual repetitivo
- já traz várias CLIs e defaults úteis
- deixa a máquina mais próxima do ambiente em que o Mira foi montado

## 3. Ferramentas que existem hoje na nossa VPS

Ferramentas observadas no host:
- `node`
- `npm`
- `pnpm`
- `git`
- `gh`
- `python3`
- `pip3`
- `claude`
- `br`
- `tmux`
- `sqlite3`
- `jq`
- `rg`

Observação:
- `fd` não está instalado hoje nesta VPS
- então, quando algum guia sugerir `fd`, usamos `find` como fallback

## 4. Instalar / validar OpenClaw

Depois do bootstrap base, validar que OpenClaw está instalado.

Comandos úteis:

```bash
openclaw --help
openclaw status
openclaw gateway status
```

Se não estiver instalado, seguir a documentação local do OpenClaw em:
- `~/.nvm/versions/node/v22.22.0/lib/node_modules/openclaw/docs`

Começar por:
- `install/index.md`
- `cli/setup.md`
- `cli/configure.md`
- `cli/gateway.md`

## 5. Estrutura esperada após o setup

Depois do OpenClaw funcional, esperamos algo como:

```text
~/.openclaw/
  openclaw.json
  credentials/
  agents/
  memory/
  workspace/
```

## 6. Clonar o brain no lugar certo

O ponto central é este:
- o repo `mira` deve viver em `~/.openclaw/workspace`

Ou seja:
- não use uma pasta separada aleatória para o brain
- o workspace ativo do agente e o repo do brain são o mesmo lugar

Fluxo:

```bash
cd ~/.openclaw
mv workspace workspace.bak.$(date +%Y%m%d-%H%M%S)   # se precisar preservar o atual

git clone <repo-privado-mira> workspace
```

Se preferir começar com workspace vazio e depois conectar o git:

```bash
cd ~/.openclaw/workspace
git init
git remote add origin <repo-privado-mira>
git fetch
git checkout -t origin/main
```

## 7. Configurar o workspace no OpenClaw

Conferir em `~/.openclaw/openclaw.json` que o workspace aponta para:

```json
{
  "agents": {
    "defaults": {
      "workspace": "/home/ubuntu/.openclaw/workspace"
    }
  }
}
```

## 8. Subir o runtime

Comandos úteis:

```bash
openclaw status
openclaw gateway restart
openclaw logs --plain --limit 200
```

## 9. Primeira validação

A máquina está perto da nossa quando:
- `openclaw status` responde sem erro
- gateway está rodando
- workspace aponta para `~/.openclaw/workspace`
- o repo `mira` está nesse path
- os core files existem
- o canal principal funciona
- o agente responde

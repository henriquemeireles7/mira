# 04 — Git backup, segredos e o que vai para o repo

O repo `mira` é backup privado do brain.

Ele não é dump completo da máquina.

## O que queremos preservar no git

Preservar:
- identidade operacional
- memória curada
- memória diária não sensível
- documentação operacional
- estrutura de projetos
- skills locais
- processos e checklists

## O que não queremos preservar no git

Não commitar:
- tokens
- API keys
- credenciais OAuth
- `~/.openclaw/credentials/`
- `~/.openclaw/openclaw.json` com segredos reais
- sessões internas do agente
- arquivos temporários sensíveis
- dumps locais que pertencem só ao host

## Regra prática

Se vazar, dá problema real?

Se sim:
- não entra no repo
- ou entra só redigido / com placeholder

## Segredos no nosso setup

Direção escolhida:
- migrar segredos de plaintext para 1Password-backed runtime injection quando possível

Enquanto isso não estiver 100% completo:
- redobrar cuidado com arquivos locais
- não transformar o workspace em cofre

## Como tratar arquivos ambíguos

Exemplo clássico:
- arquivos `.json` locais de ferramentas externas
- caches de auth
- tokens copiados manualmente

Regra:
- se o arquivo parece estado sensível ou stateful demais, deixar fora do commit até revisar

## Workflow recomendado de backup

Dentro de `~/.openclaw/workspace`:

```bash
git status
git add <arquivos-relevantes>
git commit -m "docs: update VPS setup docs"
git push
```

Observação importante:
- não usar `git add .` no automático quando o workspace estiver sujo com arquivos de runtime, testes, imports ou artefatos não revisados
- preferir staging seletivo

## Checklist antes de push

- revi os arquivos novos?
- tem segredo em texto puro?
- tem token copiado por acidente?
- tem arquivo efêmero que não deveria entrar?
- o commit representa conhecimento durável ou ruído?

## Padrão mental certo

Git do `mira` = backup do cérebro.

Não = imagem completa da VPS.

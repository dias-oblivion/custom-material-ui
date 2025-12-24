# 🔒 Guia de Instalação - Repositório Privado

Este guia explica como usar esta biblioteca em outros projetos React quando o repositório está privado.

## 📦 Opção 1: Instalar Diretamente do GitHub (Recomendado)

Esta é a forma mais simples e não requer configuração adicional.

### 1. Configurar SSH (Apenas uma vez)

```bash
# Verificar se já tem chave SSH
ls -la ~/.ssh

# Se não tiver, criar uma nova
ssh-keygen -t ed25519 -C "seu-email@example.com"

# Adicionar ao ssh-agent
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Copiar a chave pública
cat ~/.ssh/id_ed25519.pub
```

Adicione a chave SSH no GitHub:
1. Acesse: https://github.com/settings/keys
2. Clique em "New SSH key"
3. Cole a chave pública e salve

### 2. Instalar a Biblioteca

No seu projeto React:

```bash
# Instalar via SSH (recomendado)
yarn add git+ssh://git@github.com/dias-oblivion/custom-material-ui.git

# Ou especificar uma versão/tag
yarn add git+ssh://git@github.com/dias-oblivion/custom-material-ui.git#v0.1.0

# Ou uma branch específica
yarn add git+ssh://git@github.com/dias-oblivion/custom-material-ui.git#main
```

### 3. Instalar Peer Dependencies

```bash
yarn add @mui/material @emotion/react @emotion/styled
```

### 4. Usar no Projeto

```tsx
import { Button } from '@dias-oblivion/custom-material-ui'
import { theme } from '@dias-oblivion/custom-material-ui/theme'
import { ThemeProvider } from '@mui/material/styles'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="contained" color="primary" pulse rounded>
        Hello World!
      </Button>
    </ThemeProvider>
  )
}
```

### 5. Atualizar a Biblioteca

```bash
# Atualizar para a versão mais recente
yarn upgrade @dias-oblivion/custom-material-ui

# Ou reinstalar
yarn remove @dias-oblivion/custom-material-ui
yarn add git+ssh://git@github.com/dias-oblivion/custom-material-ui.git
```

---

## 📦 Opção 2: GitHub Packages (Registro Privado)

GitHub Packages funciona como um NPM privado dentro do GitHub.

### 1. Publicar no GitHub Packages

No repositório da biblioteca:

```bash
# Fazer login no GitHub Packages
npm login --registry=https://npm.pkg.github.com

# Build e publicar
yarn build
npm publish
```

### 2. Configurar Acesso no Projeto

Crie um arquivo `.npmrc` na raiz do seu projeto:

```
@dias-oblivion:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=SEU_TOKEN_AQUI
```

**Para obter o token:**
1. Acesse: https://github.com/settings/tokens
2. Clique em "Generate new token (classic)"
3. Marque: `read:packages`
4. Gere e copie o token

### 3. Instalar

```bash
yarn add @dias-oblivion/custom-material-ui
```

---

## 📦 Opção 3: Desenvolvimento Local (npm link)

Para desenvolvimento e testes locais:

### No repositório da biblioteca:

```bash
cd /path/to/custom-material-ui
yarn build
yarn link
```

### No seu projeto:

```bash
cd /path/to/seu-projeto
yarn link @dias-oblivion/custom-material-ui
```

### Para desfazer:

```bash
# No seu projeto
yarn unlink @dias-oblivion/custom-material-ui

# Na biblioteca
yarn unlink
```

---

## 🔄 Versionamento

### Criar uma Nova Versão

```bash
# Atualizar versão no package.json (ex: 0.1.0 -> 0.2.0)

# Commit e criar tag
git add .
git commit -m "chore: release v0.2.0"
git tag v0.2.0
git push && git push --tags
```

### Instalar Versão Específica

```bash
# Via Git
yarn add git+ssh://git@github.com/dias-oblivion/custom-material-ui.git#v0.2.0

# Via GitHub Packages
yarn add @dias-oblivion/custom-material-ui@0.2.0
```

---

## ⚙️ CI/CD com Repositórios Privados

### GitHub Actions

Adicione secrets no repositório do projeto:
1. Acesse: Settings → Secrets → Actions
2. Adicione: `GH_TOKEN` com um Personal Access Token

No workflow:

```yaml
- name: Install dependencies
  env:
    GH_TOKEN: ${{ secrets.GH_TOKEN }}
  run: |
    git config --global url."https://${GH_TOKEN}@github.com/".insteadOf "https://github.com/"
    yarn install
```

### Vercel/Netlify

Adicione a variável de ambiente `GH_TOKEN` nas configurações do projeto.

---

## 🎯 Comparação das Opções

| Opção | Vantagens | Desvantagens |
|-------|-----------|--------------|
| **Git direto** | Simples, sem configuração extra | Instala do source (mais lento) |
| **GitHub Packages** | Profissional, versionamento claro | Requer configuração de token |
| **npm link** | Ótimo para desenvolvimento | Apenas local, não funciona em CI/CD |

---

## 💡 Recomendação

- **Para uso geral:** Opção 1 (Git direto)
- **Para equipes grandes:** Opção 2 (GitHub Packages)
- **Para desenvolvimento:** Opção 3 (npm link)

---

## 🐛 Troubleshooting

### Erro: Permission denied (publickey)

```bash
# Verificar se a chave SSH está adicionada
ssh -T git@github.com

# Se não funcionar, adicione a chave novamente
ssh-add ~/.ssh/id_ed25519
```

### Erro: Unable to find package

Verifique se:
1. O repositório está acessível (você tem permissão)
2. A URL está correta
3. A tag/branch existe

### Build não encontrado

A biblioteca precisa estar buildada antes de ser usada:

```bash
cd custom-material-ui
yarn build
git add dist/
git commit -m "chore: add build files"
git push
```

**Nota:** Certifique-se de que `dist/` não está no `.gitignore` quando usar Git direto.

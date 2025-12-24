# Custom Material UI

Biblioteca de componentes React customizados baseados em Material UI.

## 🎨 Design System

Esta biblioteca possui um Design System completo com tokens centralizados.

- **Cor Principal:** Azul (#1976d2)
- **Tema:** Light
- **Biblioteca Base:** Material UI

## ✨ Características

- ✅ Design System com tokens centralizados
- ✅ Storybook para documentação visual
- ✅ Build otimizado para publicação
- ✅ TypeScript com tipos completos
- ✅ Suporte a temas (light/dark)
- ✅ Componentes customizados com props adicionais
- ✅ ESM e CommonJS
- ✅ Source maps incluídos

## 📦 Instalação

```bash
yarn add @dias-oblivion/custom-material-ui
```

ou

```bash
npm install @dias-oblivion/custom-material-ui
```

### Peer Dependencies

Esta biblioteca requer as seguintes peer dependencies:

```bash
yarn add react react-dom @mui/material @emotion/react @emotion/styled
```

## 🚀 Uso

### Importar Componentes

```tsx
import { Button } from '@dias-oblivion/custom-material-ui'
import { ThemeProvider } from '@mui/material/styles'
import { theme } from '@dias-oblivion/custom-material-ui/theme'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="contained" color="primary">
        Hello World
      </Button>
    </ThemeProvider>
  )
}
```

### Usar o Theme Customizado

```tsx
import { theme, tokens } from '@dias-oblivion/custom-material-ui/theme'

// Acessar os tokens diretamente
const primaryColor = tokens.colors.primary.main // #1976d2

// Usar o theme com ThemeProvider
<ThemeProvider theme={theme}>
  {/* Seus componentes */}
</ThemeProvider>
```

### Componente Button

O componente Button estende o Button do Material UI com props adicionais:

```tsx
import { Button } from '@dias-oblivion/custom-material-ui'

// Button com animação de pulso
<Button pulse variant="contained">
  Pulsing Button
</Button>

// Button totalmente arredondado
<Button rounded variant="contained">
  Rounded Button
</Button>

// Combinar props customizadas
<Button pulse rounded variant="contained" color="primary">
  Pulse + Rounded
</Button>
```

## 📖 Componentes Disponíveis

### Button

Botão customizado com animações e estilos adicionais.

**Props Customizadas:**
- `pulse?: boolean` - Adiciona animação de pulso
- `rounded?: boolean` - Botão totalmente arredondado

**Props do Material UI:**
- Todas as props do [Button do Material UI](https://mui.com/material-ui/api/button/)

### TextField

Campo de entrada customizado com animações e bordas arredondadas.

**Props Customizadas:**
- `pulse?: boolean` - Adiciona animação de pulso
- `rounded?: boolean` - Input totalmente arredondado

**Props do Material UI:**
- Todas as props do [TextField do Material UI](https://mui.com/material-ui/api/text-field/)

### Card

Cartão customizado com efeitos hover e animações.

**Props Customizadas:**
- `pulse?: boolean` - Adiciona animação de pulso
- `hoverable?: boolean` - Adiciona efeito hover com elevação
- `bordered?: boolean` - Adiciona borda ao card

**Props do Material UI:**
- Todas as props do [Card do Material UI](https://mui.com/material-ui/api/card/)

### Alert

Alerta customizado com animações e bordas destacadas.

**Props Customizadas:**
- `pulse?: boolean` - Adiciona animação de pulso
- `bordered?: boolean` - Adiciona borda destacada na cor da severidade

**Props do Material UI:**
- Todas as props do [Alert do Material UI](https://mui.com/material-ui/api/alert/)

### Avatar

Avatar customizado com bordas coloridas e badges de status.

**Props Customizadas:**
- `pulse?: boolean` - Adiciona animação de pulso
- `bordered?: boolean` - Adiciona borda ao avatar
- `borderColor?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info'` - Cor da borda
- `badge?: boolean` - Adiciona badge de status
- `badgeColor?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info' | 'default'` - Cor do badge

**Props do Material UI:**
- Todas as props do [Avatar do Material UI](https://mui.com/material-ui/api/avatar/)

## 🎨 Design Tokens

A biblioteca exporta tokens de design que você pode usar em seus projetos:

```tsx
import { tokens } from '@dias-oblivion/custom-material-ui/theme'

// Cores
tokens.colors.primary.main
tokens.colors.secondary.main

// Tipografia
tokens.typography.fontFamily
tokens.typography.fontSize.lg

// Espaçamento
tokens.spacing.md

// Border Radius
tokens.borderRadius.lg

// Sombras
tokens.shadows.md

// Breakpoints
tokens.breakpoints.md

// Transições
tokens.transitions.duration.standard
```

## 🛠️ Desenvolvimento

### Instalar dependências

```bash
yarn install
```

### Rodar Storybook

```bash
yarn storybook
```

### Build

```bash
yarn build
```

### Lint

```bash
yarn lint
```

## 📝 Licença

MIT

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 👤 Autor

**dias-oblivion**

- GitHub: [@dias-oblivion](https://github.com/dias-oblivion)

## 🔗 Links

- [Repositório](https://github.com/dias-oblivion/custom-material-ui)
- [Storybook](https://dias-oblivion.github.io/custom-material-ui)
- [Material UI](https://mui.com/)

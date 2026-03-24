# 🍎 Sorteador de Frutas

Um aplicativo web interativo desenvolvido em React para sortear frutas de forma divertida e animada. Adicione frutas à lista, remova arrastando e sorteie uma fruta aleatoriamente com uma animação envolvente!

## ✨ Funcionalidades

- **Lista Inicial**: 8 frutas pré-cadastradas (Maçã, Banana, Laranja, Uva, Morango, Abacaxi, Melancia, Kiwi)
- **Adicionar Frutas**: Campo de entrada para adicionar novas frutas à lista
- **Remover Frutas**: Arraste qualquer fruta para os lados para removê-la da lista
- **Sorteio Animado**: Botão "SORTEAR" que percorre todas as frutas antes de selecionar uma aleatoriamente
- **Interface Responsiva**: Design adaptável para desktop e dispositivos móveis
- **Suporte Touch**: Funciona perfeitamente em dispositivos touchscreen

## 🚀 Tecnologias Utilizadas

- **React 18** - Biblioteca JavaScript para interfaces de usuário
- **TypeScript** - Superset tipado do JavaScript
- **Vite** - Build tool e servidor de desenvolvimento ultrarrápido
- **CSS3** - Estilos modernos com variáveis CSS e animações
- **ESLint** - Linter para manter a qualidade do código

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

## 🛠️ Instalação e Execução

1. **Clone o repositório** (se aplicável) ou navegue até a pasta do projeto:
   ```bash
   cd fruta-rand
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Execute o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

4. **Abra o navegador** e acesse `http://localhost:5173`

## 🎮 Como Usar

### Adicionando Frutas
- Digite o nome da fruta no campo de entrada
- Pressione Enter ou clique no botão "Adicionar Fruta"

### Removendo Frutas
- Clique e arraste qualquer fruta para a esquerda ou direita
- Solte quando tiver arrastado mais de 100px

### Fazendo o Sorteio
- Clique no botão "SORTEAR"
- Assista à animação percorrer todas as frutas
- A fruta sorteada ficará destacada por alguns segundos

## 📁 Estrutura do Projeto

```
fruta-rand/
├── public/
│   └── icons.svg              # Ícones SVG
├── src/
│   ├── App.css               # Estilos principais
│   ├── App.tsx               # Componente principal
│   ├── index.css             # Estilos globais
│   └── main.tsx              # Ponto de entrada da aplicação
├── package.json              # Dependências e scripts
├── tsconfig.json             # Configuração TypeScript
├── vite.config.ts            # Configuração Vite
└── README.md                 # Este arquivo
```

## 📜 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run lint` - Executa o linter ESLint
- `npm run preview` - Visualiza o build de produção localmente

## 🎨 Personalização

### Cores
As cores podem ser personalizadas modificando as variáveis CSS em `src/index.css`:

```css
:root {
  --text: #6b6375;
  --text-h: #08060d;
  --bg: #fff;
  --border: #e5e4e7;
  --accent: #aa3bff;        /* Cor principal */
  --accent-bg: rgba(170, 59, 255, 0.1);
  --accent-border: rgba(192, 132, 252, 0.5);
  /* ... */
}
```

### Animação do Sorteio
Para ajustar a velocidade da animação, modifique os valores em `src/App.tsx`:

```typescript
const animationDuration = 2000; // Duração total (ms)
const intervalTime = 150;       // Intervalo entre trocas (ms)
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ usando React e TypeScript.

---

**Divirta-se sorteando frutas!** 🎲🍓
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

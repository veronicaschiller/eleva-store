# ÉLEVA - Premium Fashion E-commerce Store

Uma aplicação moderna de e-commerce de moda premium construída com React 19, TypeScript, Vite e styled-components.

![ÉLEVA Store](https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=600&fit=crop)

## 🌟 Características

- **Design Premium**: Interface minimalista e elegante com paleta de cores neutras
- **Totalmente Responsivo**: Mobile-first design com breakpoints otimizados
- **Performance**: Powered by Rolldown-Vite para builds ultra-rápidos
- **Type-Safe**: TypeScript estrito habilitado
- **Styled Components**: CSS-in-JS com tema centralizado
- **Componentes Reutilizáveis**: Arquitetura modular e escalável

## 🏗️ Estrutura do Projeto

```
src/
├── components/          # Componentes React reutilizáveis
│   ├── AnnouncementBar/ # Barra de anúncios no topo
│   ├── Header/          # Cabeçalho com navegação
│   ├── Hero/            # Seção hero principal
│   ├── Benefits/        # Cards de benefícios
│   ├── ProductCard/     # Card de produto individual
│   ├── FeaturedProducts/# Grid de produtos em destaque
│   ├── ShopByCategory/  # Cards de categorias
│   ├── Newsletter/      # Formulário de newsletter
│   └── Footer/          # Rodapé completo
├── data/                # Dados mock
│   └── mockData.ts      # Produtos, categorias e benefícios
├── theme/               # Sistema de design
│   └── theme.ts         # Tema centralizado (cores, fontes, etc)
├── types/               # Definições TypeScript
│   └── types.ts         # Interfaces e tipos
├── App.tsx              # Componente principal
├── main.tsx             # Entry point
└── global.css           # Estilos globais

```

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Entre no diretório
cd eleva-store

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173/`

## 📦 Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Compila para produção (TypeScript + Vite)
npm run lint     # Executa ESLint
npm run preview  # Preview do build de produção
```

## 🎨 Sistema de Design

O projeto utiliza um tema centralizado em [src/theme/theme.ts](src/theme/theme.ts) com:

- **Cores**: Paleta neutra (off-white, beige, black, gold accents)
- **Tipografia**: Inter font family com pesos variados
- **Espaçamento**: Sistema consistente de spacing
- **Breakpoints**: Mobile (480px), Tablet (768px), Desktop (1024px), Wide (1280px)
- **Shadows**: 4 níveis de elevação
- **Border Radius**: Consistência em bordas arredondadas
- **Transitions**: Animações suaves

## 🛠️ Stack Tecnológico

- **React 19.2**: Última versão estável com novos recursos
- **TypeScript 5.9**: Type checking rigoroso
- **Vite 7.2 (Rolldown)**: Bundler Rust ultra-rápido
- **Styled Components 6.3**: CSS-in-JS styling
- **ESLint 9**: Flat config com regras React

## 📱 Seções da Homepage

1. **Announcement Bar**: Barra fixa com promoções
2. **Header**: Navegação principal sticky com cart badge
3. **Hero Section**: Layout duas colunas com CTA e imagem lifestyle
4. **Benefits**: 4 cards destacando vantagens (frete grátis, pagamento seguro, etc)
5. **Featured Products**: Grid responsivo de 8 produtos
6. **Shop by Category**: 3 categorias grandes com overlays
7. **Newsletter**: Formulário de inscrição com tema dark
8. **Footer**: Links de navegação, social media e informações legais

## 🎯 Próximos Passos

- [ ] Adicionar React Router para navegação entre páginas
- [ ] Implementar gerenciamento de estado (Context API ou Zustand)
- [ ] Criar páginas de produto individual (PDP)
- [ ] Implementar carrinho de compras funcional
- [ ] Adicionar autenticação de usuário
- [ ] Integrar com API backend
- [ ] Adicionar testes (Vitest + React Testing Library)
- [ ] Implementar filtros e busca de produtos

## 📄 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Desenvolvedor

Desenvolvido com ❤️ usando React e TypeScript

---

**ÉLEVA** - Elevate Your Everyday Style

# 🏢 Portal de Reclamações

Um sistema moderno e responsivo para gerenciamento de reclamações, desenvolvido com React, TypeScript e Vite.

## 📋 Sobre o Projeto

O Portal de Reclamações é uma aplicação web que permite aos usuários registrarem suas reclamações de forma rápida e segura. A aplicação oferece uma interface intuitiva para envio e gerenciamento de reclamações, com funcionalidades completas de CRUD.

## ✨ Funcionalidades

- **📝 Envio de Reclamações**: Formulário responsivo para registro de novas reclamações
- **📊 Listagem de Reclamações**: Visualização organizada de todas as reclamações registradas
- **🗑️ Exclusão de Reclamações**: Sistema de exclusão com confirmação via toast
- **🎨 Interface Moderna**: Design responsivo e acessível
- **⚡ Notificações Toast**: Sistema de notificações elegante e não-intrusivo
- **🔄 Sincronização em Tempo Real**: Integração com API externa para persistência de dados

## 🚀 Tecnologias Utilizadas

### Frontend
- **React 18** - Biblioteca para construção de interfaces
- **TypeScript** - Superset tipado do JavaScript
- **Vite** - Build tool moderna e rápida
- **CSS3** - Estilização avançada com animações e responsividade

### Backend/API
- **CRUD CRUD API** - API externa para persistência de dados
- **Axios** - Cliente HTTP para requisições à API

### Ferramentas de Desenvolvimento
- **ESLint** - Linting e padronização de código
- **VS Code** - Editor de código recomendado

## 🛠️ Instalação e Execução

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

### Passos para execução

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd my-app
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Execute a aplicação**
   ```bash
   npm run dev
   ```

4. **Acesse a aplicação**
   - Abra seu navegador e acesse `http://localhost:5173`

## 📁 Estrutura do Projeto

```
my-app/
├── src/
│   ├── components/
│   │   ├── FormularioReclamacao.tsx    # Formulário de envio
│   │   ├── ListaReclamacoes.tsx        # Lista de reclamações
│   │   └── ItemReclamacao.tsx          # Item individual
│   ├── tipos/
│   │   └── Reclamacao.ts               # Tipos TypeScript
│   ├── App.tsx                         # Componente principal
│   ├── App.css                         # Estilos globais
│   └── main.tsx                        # Ponto de entrada
├── public/                             # Arquivos estáticos
├── package.json                        # Dependências e scripts
└── README.md                          # Documentação
```

## 🎨 Características Técnicas

### Responsividade
- Design mobile-first
- Breakpoints para diferentes tamanhos de tela
- Layout flexível e adaptativo

### Acessibilidade
- Atributos ARIA apropriados
- Navegação por teclado
- Labels descritivos
- Contraste adequado de cores

### Performance
- Componentes otimizados
- Build otimizada com Vite
- Lazy loading quando necessário

## 🔧 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run preview` - Visualiza build de produção localmente
- `npm run lint` - Executa verificação de linting

## 🌟 Funcionalidades Avançadas

### Sistema de Toast
- Confirmação elegante para exclusões
- Notificações de sucesso não-intrusivas
- Animações suaves e modernas
- Posicionamento inteligente

### Gerenciamento de Estado
- Estado local otimizado com React Hooks
- Sincronização com API externa
- Tratamento de erros robusto

## 📱 Compatibilidade

- Chrome (versão 90+)
- Firefox (versão 88+)
- Safari (versão 14+)
- Edge (versão 90+)

## 👨‍💻 Desenvolvedor

**Rodrigo Albuquerque**
- GitHub: [@rodrigoalbuq](https://github.com/rodrigoalbuq)

## 📄 Licença

Este projeto está sob a licença MIT. .

---

© 2026 Portal de Reclamações. Todos os direitos reservados.

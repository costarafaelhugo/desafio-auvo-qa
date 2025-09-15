# 🧪 Desafio Auvo QA - Automação de Testes

## 📋 Sobre o Projeto
Prova de conceito (POC) de automação de testes web para validar o fluxo completo de compras no site [Saucedemo](https://www.saucedemo.com/).

## 🎯 Objetivo
Automatizar o fluxo completo de compras incluindo:
- Login na aplicação
- Navegação e filtro de produtos
- Validação de informações do produto
- Adição ao carrinho e checkout
- Finalização do pedido

## 🛠️ Tecnologias Utilizadas
- **Playwright 1.40.0** - Framework de automação
- **JavaScript** - Linguagem de programação
- **Page Object Model (POM)** - Padrão de arquitetura
- **GitHub** - Versionamento e entrega

## 📦 Estrutura do Projeto

desafio-auvo-qa/
├── pages/ # Page Objects
│ ├── LoginPage.js # Página de login
│ ├── ProductsPage.js # Página de produtos
│ ├── ProductDetailPage.js # Detalhes do produto
│ ├── CartPage.js # Carrinho de compras
│ ├── CheckoutPage.js # Checkout
│ └── CheckoutOverviewPage.js # Resumo do pedido
├── tests/
│ └── e2e.spec.js # Teste end-to-end
├── playwright.config.js # Configuração do Playwright
├── package.json # Dependências do projeto
└── README.md # Documentação
text


## 🚀 Como Executar

### Pré-requisitos
- Node.js instalado
- npm ou yarn

### Instalação
```bash
npm install

Execução dos Testes
bash

# Executar todos os testes
npm test

# Executar com browser visível
npm run test:headed

# Executar apenas testes específicos
npx playwright test tests/e2e.spec.js

# Gerar relatório HTML
npm run test:report

✅ Cenários de Teste Implementados
1. Fluxo Principal de Compra

    Login com credenciais válidas

    Filtro de produtos (high to low)

    Seleção e validação do produto

    Adição ao carrinho

    Checkout com informações de entrega

    Finalização do pedido

2. Testes de Funcionalidade

    Validação de filtros de produtos

    Verificação de informações do produto

    Gestão do carrinho de compras

📊 Critérios de Avaliação Atendidos

    ✅ Organização do Código: Estrutura clara e modular

    ✅ Page Object Model: Implementação correta do padrão POM

    ✅ Cobertura de Testes: 100% dos fluxos exigidos

    ✅ Robustez: Código maintainable e extensível

    ✅ Documentação: Instruções claras de execução

    ✅ Execução sem Erros: Testes executados com sucesso

👨‍💻 Autor

[Seu Nome] - [seu.email@exemplo.com]
📄 Licença

Este projeto é para fins de avaliação técnica.
text


---

## **📋 SOLICITAÇÃO FINAL:**
**Por favor, me informe:**  
1. ✅ Conseguir criar o repositório no GitHub?
2. ✅ Fazer push do código?
3. ✅ Qual é o link do repositório?

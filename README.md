<div align="center">
  <img src="./img/simbolo.svg" alt="Logotipo Dama da Noite Eclipse" width="100" />

  # 🌙 Dama da Noite Eclipse

  ![Status](https://img.shields.io/badge/Status-Conclu%C3%ADdo-ff8a1f?style=for-the-badge)
  ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
  ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
  ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=2a1233)

  <p>
    <strong>Acesse o projeto online:</strong>
    <a href="https://mariaflaviasilvasilva-alt.github.io/dama-da-noite-eclipse/">mariaflaviasilvasilva-alt.github.io/dama-da-noite-eclipse</a>
  </p>
</div>

## 📋 Sobre o Projeto

A **Dama da Noite Eclipse** é uma vitrine digital e plataforma de pedidos front-end desenvolvida para uma loja fictícia de cosméticos, maquiagens, skincare e acessórios. Concebido como projeto prático na disciplina de **Linguagem de Marcação** do curso Técnico em Desenvolvimento de Sistemas do **SENAI Mauá ("Jairo Candido")**, sob orientação do **Prof. Eder Fiori Saraiva Chimenes**, o sistema simula um comércio real de preço acessível, com catálogo principal a **R$ 10,00** e seção especial a **R$ 5,00**.

Por operar sem servidor back-end ou gateway de pagamento, toda a jornada de compra foi projetada para funcionar **100% no navegador**: o cliente explora os produtos, monta uma sacola persistente e dispara o orçamento estruturado diretamente para o WhatsApp comercial da loja com um único clique.

## ✨ Funcionalidades e Diferenciais

- **Vitrine Editorial Responsiva (`index.html`):**
  - Cabeçalho fixo translúcido (*glassmorphism*) acompanhado de barra de progresso de leitura em tempo real.
  - **Carrossel Interativo de Destaques:** 12 produtos principais com destaque central dinâmico, navegação por setas, teclado, arraste (*drag*) e efeito de inclinação 3D (*tilt*).
  - **Catálogo Dinâmico por Categorias:** Filtragem instantânea em 8 seções (*Rosto, Olhos, Lábios, Cuidados, Unhas, Acessórios, Kits e Presentes, Especiais*) com adição rápida à sacola.
  - **Indicadores Animados & Microinterações (`efeitos.js`):** Contadores numéricos e animações de entrada acionados conforme a rolagem da página via `IntersectionObserver`.
- **Sacola Persistente (`localStorage`):**
  - Botão flutuante com contador dinâmico em todas as telas e notificações visuais (*toast*) a cada interação.
  - Persistência automática dos itens selecionados mesmo após recarregar ou fechar o navegador.
- **Checkout e Cotação via WhatsApp (`cotacao.html`):**
  - Gestão completa dos itens escolhidos (ajuste de quantidade, remoção individual, limpeza total e cálculo automático do subtotal).
  - Adição de itens avulsos agrupados por categoria diretamente na tela de orçamento.
  - Validação em tempo real de dados do cliente (nome, e-mail via Regex, máscara automática de telefone/DDD e consentimento LGPD).
  - Geração dinâmica de link `wa.me` com resumo formatado do pedido.

## 🎨 Sistema Visual & Acessibilidade

A estética editorial combina contrastes noturnos profundos com tons quentes e acolhedores, acompanhada de 16 ilustrações vetoriais autorais (`.svg`) e suporte a leitura assistiva (`ARIA` e `prefers-reduced-motion`):

| Papel Visual | Token | Código Hex |
| :--- | :---: | :---: |
| **Fundo Principal** | Creme Suave | `#fff7ec` |
| **Superfícies & Cards** | Pêssego Claro | `#ffeedd` |
| **Contraste & Textos** | Ameixa Noturno | `#2a1233` |
| **Destaques & Botões** | Laranja Eclipse | `#ff8a1f` |
| **Detalhes & Invertido** | Dourado Lunar | `#ffd08a` |

- **Tipografia:** *Cormorant Garamond* (títulos editoriais) e *Nunito* (interface e leitura).

## 📁 Arquitetura de Arquivos

```text
dama-da-noite-eclipse/
├── index.html          # Página principal (vitrine, carrossel, categorias e história da marca)
├── cotacao.html        # Página de revisão da sacola e checkout via WhatsApp
├── style.css           # Arquitetura CSS (variáveis, Grid/Flexbox, responsividade e animações)
├── script.js           # Motor interativo (sacola, carrossel, abas, validações e API WhatsApp)
├── efeitos.js          # Animações de rolagem, microinterações e efeitos visuais da interface
├── img/                # Identidade visual (simbolo.svg)
│   └── produtos/       # 16 ilustrações vetoriais (.svg) dos itens do catálogo
└── README.md           # Documentação do projeto

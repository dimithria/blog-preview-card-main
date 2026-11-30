[Português](#português) | [English](#english)

# Frontend Mentor - Blog preview card

Este projeto reproduz o desafio **Blog preview card** do Frontend Mentor. A página apresenta um cartão com uma ilustração, uma categoria, uma data de publicação, título, descrição e informações do autor.

![Prévia do projeto](./preview.jpg)

## Funcionalidades

- Layout responsivo para desktop e dispositivos móveis.
- Alternância de conteúdo entre inglês e português brasileiro.
- Atualização automática do atributo `lang` da página.
- Estados de interação no cartão e no título.
- Tipografia com a fonte Figtree.
- Estrutura semântica baseada em `main`, `footer`, títulos e imagens com texto alternativo.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript

## Estrutura do projeto

```text
.
├── assets/
│   ├── fonts/
│   └── images/
├── design/
├── index.html
├── style.css
├── script.js
├── preview.jpg
└── README.md
```

## Como executar

1. Clone ou baixe este repositório.
2. Abra a pasta do projeto.
3. Execute o arquivo `index.html` no navegador.

Também é possível utilizar a extensão **Live Server** no VS Code para visualizar e atualizar a página automaticamente.

## Funcionalidade de idioma

Os textos em inglês e português ficam armazenados no objeto `translations` do arquivo `script.js`. Ao clicar nos botões **EN** ou **PT-BR**, o JavaScript atualiza os elementos do cartão e destaca o idioma selecionado.

## Desenvolvimento

Durante a implementação, foram praticados conceitos como:

- Construção de componentes com HTML semântico.
- Centralização e organização de elementos com Flexbox.
- Uso de variáveis CSS para cores e estilos reutilizáveis.
- Sombreamento e estados interativos.
- Media queries para adaptação em telas menores.
- Manipulação de elementos e eventos com JavaScript.
- Atualização dinâmica do idioma da página.

## Responsividade

A largura máxima do cartão é de `384px`. Em telas com até `375px`, o espaçamento interno e o tamanho da fonte são reduzidos para preservar a legibilidade e os espaços entre os elementos.

## Autor

Projeto desenvolvido por [Dimítria Bruzaca](https://github.com/dimithria).

- GitHub: [@dimithria](https://github.com/dimithria)
- Desafio: [Frontend Mentor](https://www.frontendmentor.io/challenges/blog-preview-card-ckPaj01IcS)

---

#### English

# Frontend Mentor - Blog preview card

This project recreates the **Blog preview card** challenge from Frontend Mentor. The page displays a card featuring an illustration, a category, a publication date, a title, a description, and author information.

![Project preview](./preview.jpg)

## Features

- Responsive layout for desktop and mobile devices.
- Content switching between English and Brazilian Portuguese.
- Automatic updating of the page’s `lang` attribute.
- Interaction states for the card and title.
- Typography using the Figtree font.
- Semantic structure based on `main`, `footer`, headings, and images with alt text.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript

## Project Structure
```text
.
├── assets/
│   ├── fonts/
│   └── images/
├── design/
├── index.html
├── style.css
├── script.js
├── preview.jpg
└── README.md
```

## How to Run

1. Clone or download this repository.
2. Open the project folder.
3. Run the `index.html` file in your browser.

You can also use the **Live Server** extension in VS Code to view and automatically refresh the page.

## Language Functionality

The English and Portuguese texts are stored in the `translations` object in the `script.js` file. When you click the **EN** or **PT-BR** buttons, JavaScript updates the card elements and highlights the selected language.

## Development

During implementation, the following concepts were applied:

- Building components with semantic HTML.
- Aligning and organizing elements with Flexbox.
- Using CSS variables for reusable colors and styles.
- Shading and interactive states.
- Media queries for adaptation to smaller screens.
- Manipulating elements and events with JavaScript.
- Dynamically updating the page’s language.

## Responsiveness

The maximum width of the card is `384px`. On screens up to `375px` wide, the internal spacing and font size are reduced to preserve readability and the spacing between elements.

## Author

Project developed by [Dimítria Bruzaca](https://github.com/dimithria).

- GitHub: [@dimithria](https://github.com/dimithria)
- Desafio: [Frontend Mentor](https://www.frontendmentor.io/challenges/blog-preview-card-ckPaj01IcS)
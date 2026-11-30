
const translations = {
    en: {
        category: "Learning",
        published: "Published 21 Dec 2023",
        title: "HTML & CSS foundations",
        description: "These languages are the backbone of every website, defining structure, content, and presentation.",
        author: "Greg Hooper"
    },

    pt: {
        category: "Aprendizado",
        published: "Publicado em 21 Dez 2023",
        title: "Fundamentos de HTML e CSS",
        description: "Essas linguagens são a base de todo site, definindo sua estrutura, conteúdo e apresentação.",
        author: "Greg Hooper"
    }
};

const btnEn = document.getElementById("btn-en");
const btnPt = document.getElementById("btn-pt");

function changeLanguage(language) {

    document.getElementById("category").textContent =
        translations[language].category;

    document.getElementById("published").textContent =
        translations[language].published;

    document.getElementById("title").textContent =
        translations[language].title;

    document.getElementById("description").textContent =
        translations[language].description;

    document.getElementById("author").textContent =
        translations[language].author;

    // Atualiza os botões ativos
    btnEn.classList.toggle("active", language === "en");
    btnPt.classList.toggle("active", language === "pt");

    // Atualiza o idioma do documento
    document.documentElement.lang =
        language === "en" ? "en" : "pt-BR";
}

// Eventos dos botões
btnEn.addEventListener("click", () => {
    changeLanguage("en");
});

btnPt.addEventListener("click", () => {
    changeLanguage("pt");
});

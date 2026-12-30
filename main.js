
/* ========================================
   CHROMA FLOWER - MAIN JAVASCRIPT
======================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ========================================
     DISCOGRAPHY
  ======================================== */

  const navigation = document.querySelector(".artist-navigation");
  const tabs = document.querySelectorAll(".artist-tab");
  const categories = document.querySelectorAll(".artist-category");
  const totalElement = document.querySelector("#total-releases");

  // Verifica se a página possui discografia.
  if (navigation && tabs.length && categories.length) {

    let totalAlbums = 0;

    // Atualiza os contadores de cada artista.
    categories.forEach(category => {

      const count = category.querySelectorAll(".album-card").length;

      totalAlbums += count;

      const counter = navigation.querySelector(
        `[data-count="${category.dataset.category}"]`
      );

      if (counter) {
        counter.textContent = String(count).padStart(2, "0");
      }

      // Atualiza o número de lançamentos da categoria.
      const categoryTotal = category.querySelector(".category-total");

      if (categoryTotal) {
        categoryTotal.textContent =
          `${String(count).padStart(2, "0")} ${count === 1 ? "RELEASE" : "RELEASES"}`;
      }

    });

    // Atualiza o total geral.
    if (totalElement) {
      totalElement.textContent = String(totalAlbums).padStart(2, "0");
    }

    // Exibe a categoria selecionada.
    function showCategory(selectedCategory) {

      const targetCategory = [...categories].find(
        category => category.dataset.category === selectedCategory
      );

      // Impede selecionar uma categoria inexistente.
      if (!targetCategory) return;

      tabs.forEach(tab => {

        const isActive = tab.dataset.category === selectedCategory;

        tab.classList.toggle("active", isActive);
        tab.setAttribute("aria-pressed", String(isActive));

      });

      categories.forEach(category => {

        const isActive = category === targetCategory;

        category.classList.toggle("active", isActive);
        category.hidden = !isActive;

      });

    }

    // Eventos dos botões.
    tabs.forEach(tab => {

      tab.addEventListener("click", () => {
        showCategory(tab.dataset.category);
      });

    });

    // Inicializa com a primeira categoria ativa.
    const initialTab =
      navigation.querySelector(".artist-tab.active") || tabs[0];

    showCategory(initialTab.dataset.category);

  }


  /* ========================================
     COPYRIGHT YEAR
  ======================================== */

  const copyrightYear = document.querySelector("#copyright-year");

  if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
  }

});

const sidebarToggleBtns = document.querySelectorAll(".sidebar-toggle");
const sidebar = document.querySelector(".sidebar");
const searchForm = document.querySelector(".search-form");
const themeToggleBtn = document.querySelector(".theme-toggle");
const themeIcon = themeToggleBtn.querySelector(".theme-icon");
const menuLinks = document.querySelectorAll(".menu-link");

// Actualiza el ícono del tema según el tema actual y el estado de la barra lateral
const updateThemeIcon = () => {
  const isDark = document.body.classList.contains("dark-theme");
  themeIcon.textContent = sidebar.classList.contains("collapsed") ? (isDark ? "light_mode" : "dark_mode") : "dark_mode";
};

// Aplica el tema oscuro si está guardado o si el sistema lo prefiere, luego actualiza el ícono
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const shouldUseDarkTheme = savedTheme === "dark" || (!savedTheme && systemPrefersDark);
document.body.classList.toggle("dark-theme", shouldUseDarkTheme);
updateThemeIcon();

// Alterna entre temas al hacer clic en el botón de tema
themeToggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-theme");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateThemeIcon();
});

// Alterna el estado colapsado de la barra lateral al hacer clic en los botones
sidebarToggleBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
    updateThemeIcon();
  });
});

// Expande la barra lateral cuando se hace clic en el formulario de búsqueda
searchForm.addEventListener("click", () => {
  if (sidebar.classList.contains("collapsed")) {
    sidebar.classList.remove("collapsed");
    searchForm.querySelector("input").focus();
  }
});

// Expande la barra lateral por defecto en pantallas grandes
if (window.innerWidth > 768) sidebar.classList.remove("collapsed");


// --- CÓDIGO AÑADIDO PARA LA NAVEGACIÓN ENTRE PÁGINAS ---
const contentPages = document.querySelectorAll(".content-page");

menuLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault(); // Evita que la página se recargue

    const targetPageId = link.getAttribute("data-target");

    // Oculta todas las páginas
    contentPages.forEach((page) => {
      page.classList.remove("active");
    });

    // Muestra solo la página de destino
    const targetPage = document.getElementById(targetPageId);
    if (targetPage) {
      targetPage.classList.add("active");
    }

    // Actualiza el estado 'active' en los enlaces del menú
    menuLinks.forEach((item) => {
      item.classList.remove("active");
    });
    link.classList.add("active");
  });
});

/// --- CÓDIGO ACTUALIZADO PARA EL MODAL HÍBRIDO ---

const productCards = document.querySelectorAll(".product-card");
const modal = document.getElementById("product-modal");

if (modal) {
    const modalCloseBtn = modal.querySelector(".modal-close");
    const modalName = document.getElementById("modal-name");
    const modalPrice = document.getElementById("modal-price");
    const modalImg = document.getElementById("modal-img");
    const modalDesc = document.getElementById("modal-desc");
    const modalColors = document.getElementById("modal-colors");
    const featuresGrid = document.getElementById("modal-features-grid");
    const modalDivider = document.getElementById("modal-divider");

    productCards.forEach(card => {
        card.addEventListener("click", () => {
            // 1. Obtener todos los datos de la tarjeta
            const name = card.dataset.name;
            const price = card.dataset.price;
            const img = card.dataset.img;
            const desc = card.dataset.desc;
            const colors = JSON.parse(card.dataset.colors);
            // Si no existe data-features, se usa un array vacío para evitar errores
            const features = JSON.parse(card.dataset.features || "[]");

            // 2. Poblar la información principal y la descripción simple
            modalName.textContent = name;
            modalPrice.textContent = price;
            modalImg.src = img;
            modalDesc.textContent = desc;

            modalColors.innerHTML = "";
            colors.forEach(color => {
                const colorDiv = document.createElement("span");
                colorDiv.classList.add("color-swatch");
                colorDiv.style.backgroundColor = color;
                modalColors.appendChild(colorDiv);
            });

            // 3. Limpiar y poblar la rejilla de características (si existen)
            featuresGrid.innerHTML = "";
            if (features.length > 0) {
                modalDivider.style.display = "block"; // Mostrar el separador
                features.forEach(feature => {
                    const featureDiv = document.createElement("div");
                    featureDiv.className = "feature-card";
                    if (feature.size === 'tall') {
                        featureDiv.classList.add('tall');
                    }
                    featureDiv.innerHTML = `
                        <h4 class="feature-title">${feature.title}</h4>
                        <img src="${feature.image}" alt="${feature.title}" class="feature-image">
                        <div class="feature-expand-icon">
                            <span class="material-symbols-rounded" style="font-size: 1rem;">expand_more</span>
                        </div>
                    `;
                    featuresGrid.appendChild(featureDiv);
                });
            } else {
                modalDivider.style.display = "none"; // Ocultar el separador si no hay features
            }
            
            // 4. Mostrar el modal
            modal.style.display = "flex";
        });
    });

    function closeModal() {
        modal.style.display = "none";
    }

    modalCloseBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}
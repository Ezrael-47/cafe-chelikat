const menuItems = [
  { name: "اسپرسو", description: "شات قهوهٔ غلیظ با دانهٔ تازه‌برشت", category: "hot", categoryLabel: "قهوه گرم", price: 120, badge: "کلاسیک" },
  { name: "آمریکانو", description: "اسپرسو با آب داغ و طعمی متعادل", category: "hot", categoryLabel: "قهوه گرم", price: 150, badge: "" },
  { name: "کاپوچینو", description: "اسپرسو، شیر و فوم نرم", category: "hot", categoryLabel: "قهوه گرم", price: 190, badge: "محبوب" },
  { name: "لاته", description: "اسپرسو با شیر بخارداده‌شده", category: "hot", categoryLabel: "قهوه گرم", price: 210, badge: "" },
  { name: "لاته دارچین", description: "لاته با عطر دارچین و شیرینی ملایم", category: "hot", categoryLabel: "قهوه گرم", price: 230, badge: "پیشنهاد ما" },
  { name: "موکا", description: "قهوه، شیر و شکلات", category: "hot", categoryLabel: "قهوه گرم", price: 240, badge: "" },
  { name: "فلت وایت", description: "اسپرسوی دوبل با شیر مخملی", category: "hot", categoryLabel: "قهوه گرم", price: 220, badge: "" },
  { name: "کارامل ماکیاتو", description: "اسپرسو، شیر و کارامل", category: "hot", categoryLabel: "قهوه گرم", price: 250, badge: "ویژه" },

  { name: "آیس آمریکانو", description: "اسپرسو و آب خنک روی یخ", category: "cold", categoryLabel: "نوشیدنی سرد", price: 160, badge: "" },
  { name: "آیس لاته", description: "اسپرسو و شیر خنک با یخ", category: "cold", categoryLabel: "نوشیدنی سرد", price: 220, badge: "محبوب" },
  { name: "کولدبرو", description: "قهوهٔ دم‌سرد با طعمی نرم", category: "cold", categoryLabel: "نوشیدنی سرد", price: 230, badge: "تازه" },
  { name: "آیس موکا", description: "قهوه، شیر، شکلات و یخ", category: "cold", categoryLabel: "نوشیدنی سرد", price: 250, badge: "" },
  { name: "لیموناد خانگی", description: "لیمو، نعناع تازه و یخ", category: "cold", categoryLabel: "نوشیدنی سرد", price: 170, badge: "" },
  { name: "آیس‌تی هلو", description: "چای سرد با طعم هلو", category: "cold", categoryLabel: "نوشیدنی سرد", price: 180, badge: "" },

  { name: "ماچا لاته", description: "ماچای ژاپنی با شیر", category: "tea", categoryLabel: "چای و ماچا", price: 260, badge: "ویژه" },
  { name: "چای ماسالا", description: "چای سیاه، شیر و ادویه‌های گرم", category: "tea", categoryLabel: "چای و ماچا", price: 190, badge: "" },
  { name: "چای دارچین", description: "چای دم‌کرده با عطر دارچین", category: "tea", categoryLabel: "چای و ماچا", price: 130, badge: "" },
  { name: "چای سبز", description: "چای سبز سبک و خوش‌عطر", category: "tea", categoryLabel: "چای و ماچا", price: 140, badge: "" },

  { name: "کیک هویج", description: "کیک تازه با گردو و ادویهٔ ملایم", category: "sweet", categoryLabel: "شیرینی", price: 180, badge: "روزانه" },
  { name: "کوکی شکلاتی", description: "کوکی گرم با تکه‌های شکلات", category: "sweet", categoryLabel: "شیرینی", price: 120, badge: "" },
  { name: "کروسان کره‌ای", description: "خمیر لایه‌ای و تازه", category: "sweet", categoryLabel: "شیرینی", price: 160, badge: "تازه" },
  { name: "چیزکیک", description: "چیزکیک خامه‌ای با بیس بیسکویتی", category: "sweet", categoryLabel: "شیرینی", price: 210, badge: "" },
  { name: "براونی", description: "کیک شکلاتی مرطوب با گردو", category: "sweet", categoryLabel: "شیرینی", price: 170, badge: "" },
  { name: "رول دارچین", description: "خمیر نرم با دارچین و گلیز", category: "sweet", categoryLabel: "شیرینی", price: 175, badge: "محبوب" }
];

const menuGrid = document.querySelector("#menuGrid");
const searchInput = document.querySelector("#menuSearch");
const emptyMessage = document.querySelector("#emptyMessage");
const filterButtons = document.querySelectorAll(".filter-button");

let activeCategory = "all";

function renderMenu() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("fa-IR");

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;

    const searchableText =
      `${item.name} ${item.description} ${item.categoryLabel}`
        .toLocaleLowerCase("fa-IR");

    return matchesCategory && searchableText.includes(searchTerm);
  });

  menuGrid.innerHTML = filteredItems.map((item) => `
    <article class="menu-card">
      <div class="menu-card-top">
        <span class="menu-category">${item.categoryLabel}</span>
        ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ""}
      </div>

      <div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      </div>

      <div class="menu-card-bottom">
        <span class="menu-price">${item.price}T</span>
        <span class="menu-plus" aria-hidden="true">+</span>
      </div>
    </article>
  `).join("");

  emptyMessage.hidden = filteredItems.length > 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });

    renderMenu();
  });
});

searchInput.addEventListener("input", renderMenu);

renderMenu();

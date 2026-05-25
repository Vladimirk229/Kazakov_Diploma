function CategoriesSidebar({ categories, selectedCategory, onCategorySelect }) {
  return (
    <aside className="categories-sidebar">
      <h3 className="categories-sidebar__title">Categories</h3>

      <button
        type="button"
        className={
          selectedCategory === ""
            ? "categories-sidebar__button categories-sidebar__button--active"
            : "categories-sidebar__button"
        }
        onClick={() => onCategorySelect("")}
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={
            selectedCategory === category
              ? "categories-sidebar__button categories-sidebar__button--active"
              : "categories-sidebar__button"
          }
          onClick={() => onCategorySelect(category)}
        >
          {category}
        </button>
      ))}
    </aside>
  );
}

export default CategoriesSidebar;
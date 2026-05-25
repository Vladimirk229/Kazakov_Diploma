import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../api/productApi";
import SearchBar from "../components/searchBar";
import CategoriesSidebar from "../components/categoriesSidebar";
import ProductCard from "../components/productCard";
import "../styles/home.css";

function GuestHomePage() {
  const [products, setProducts] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        setErrorMessage("Failed to load products.");
      }
    };

    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = products.map((product) => product.category);
    return [...new Set(uniqueCategories)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchValue.toLowerCase());

      const matchesCategory =
        selectedCategory === "" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchValue, selectedCategory]);

  return (
    <div className="home-page">
      <div className="home-page__top">
        <SearchBar
          searchValue={searchValue}
          onSearchChange={setSearchValue}
        />
      </div>

      <div className="home-page__content">
        <CategoriesSidebar
          categories={categories}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />

        <main className="home-page__products">
          <h1 className="home-page__title">Popular electronics</h1>

          {errorMessage && (
            <p className="home-page__error">{errorMessage}</p>
          )}

          {!errorMessage && filteredProducts.length === 0 && (
            <p className="home-page__empty">No products found.</p>
          )}

          <div className="home-page__grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isUser={false}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default GuestHomePage;
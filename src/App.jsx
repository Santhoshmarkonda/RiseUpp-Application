import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryTabs from "./components/CategoryTabs";
import ImageGallery from "./components/ImageGallery";
import Footer from "./components/Footer";

function App() {
  const [query, setQuery] = useState("animals");

  return (
    <>
      <Header />
      <SearchBar onSearch={setQuery} />
      <CategoryTabs onCategorySelect={setQuery} />
      <ImageGallery query={query} />
      <Footer />
    </>
  );
}

export default App;
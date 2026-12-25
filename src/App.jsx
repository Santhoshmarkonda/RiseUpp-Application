import { useState } from "react";
import "./App.css";
import {
  Header,
  SearchBar,
  CategoryTabs,
  ImageGallery,
  Footer,
} from "./components";
import { DEFAULT_QUERY } from "./constants/categories";

function App() {
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [orientation, setOrientation] = useState("all");

  const handleReset = () => {
    setQuery(DEFAULT_QUERY);
    setOrientation("all");
  };

  return (
    <>
      <Header
        activeQuery={query}
        onSearch={setQuery}
        onSelectCategory={setQuery}
        onReset={handleReset}
      />
      <CategoryTabs activeQuery={query} onCategorySelect={setQuery} />
      <main>
        <SearchBar activeQuery={query} />
        <ImageGallery
          key={`${query}-${orientation}`}
          query={query}
          orientation={orientation}
          onOrientationChange={setOrientation}
          onReset={handleReset}
        />
      </main>
      <Footer onSelectCategory={setQuery} />
    </>
  );
}

export default App;

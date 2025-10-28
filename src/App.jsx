import React, { useState } from "react";
import SearchBar from "./components/searchBar";
import BookCard from "./components/bookCard";

const App = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (title) => {
    setLoading(true);
    setError("");
    setBooks([]);

    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(title)}`
      );
      if (!res.ok) throw new Error("Network response was not ok");
      const data = await res.json();
      if (!data.docs || data.docs.length === 0) {
        setError("No results found.");
        setLoading(false);
        return;
      }
      setBooks(data.docs.slice(0, 20)); // Show up to 20 matches
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-2 md:px-32 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">Book Finder</h1>
      <SearchBar onSearch={handleSearch} />
      {loading && (
        <div className="text-center mt-4 text-blue-600">Loading...</div>
      )}
      {error && <div className="text-center mt-4 text-red-500">{error}</div>}
      <div className="grid md:grid-cols-3 sm:grid-cols-1 gap-6 mt-6">
        {books.map((book) => (
          <BookCard key={book.key} book={book} />
        ))}
      </div>
    </div>
  );
};

export default App;

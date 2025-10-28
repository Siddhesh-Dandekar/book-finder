import React from "react";

const BookCard = ({ book }) => {
  const coverId = book.cover_i;
  const imageUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/128x180?text=No+Cover";

  return (
    <div className="bg-white p-4 shadow rounded flex">
      <img src={imageUrl} alt="" className="w-24 h-36 object-cover mr-4" />
      <div>
        <h2 className="text-lg font-bold">{book.title}</h2>
        <div className="text-sm mb-2">
          <span className="text-gray-600">
            by {book.author_name?.join(", ") || "Unknown Author"}
          </span>
        </div>
        <div className="text-xs text-gray-500">
          First published: {book.first_publish_year || "N/A"}
        </div>
      </div>
    </div>
  );
};

export default BookCard;

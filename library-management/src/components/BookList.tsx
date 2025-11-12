import React from "react";
import { Book } from "../types/Book";

interface Props {
  books: Book[];
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

const BookList: React.FC<Props> = ({ books, onDelete, onToggle }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {books.map((book) => (
        <div key={book.id} className="p-4 border rounded-lg shadow">
          <h3 className="font-bold text-lg">{book.title}</h3>
          <p>Author: {book.author}</p>
          <p>Year: {book.year}</p>
          <p>Status: 
            <span className={book.available ? "text-green-600" : "text-red-600"}>
              {book.available ? " Available" : " Borrowed"}
            </span>
          </p>
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => onToggle(book.id)}
              className="bg-blue-500 text-white px-2 py-1 rounded"
            >
              Toggle Status
            </button>
            <button
              onClick={() => onDelete(book.id)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BookList;
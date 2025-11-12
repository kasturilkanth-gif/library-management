import React, { useState } from "react";
import { Book } from "../types/Book";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";

const ManageBooks: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);

  const addBook = (book: Book) => setBooks([...books, book]);
  const deleteBook = (id: string) =>
    setBooks(books.filter((book) => book.id !== id));
  const toggleStatus = (id: string) =>
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, available: !book.available } : book
      )
    );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Manage Books</h2>
      <BookForm onAdd={addBook} />
      <BookList books={books} onDelete={deleteBook} onToggle={toggleStatus} />
    </div>
  );
};

export default ManageBooks;
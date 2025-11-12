import React, { useState } from "react";
import { Book } from "../types/Book";
import { v4 as uuidv4 } from "uuid";

interface Props {
  onAdd: (book: Book) => void;
}

const BookForm: React.FC<Props> = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState<number>(2024);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    const newBook: Book = {
      id: uuidv4(),
      title,
      author,
      year,
      available: true,
    };
    onAdd(newBook);
    setTitle("");
    setAuthor("");
    setYear(2024);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mb-6">
      <input
        type="text"
        placeholder="Book title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <input
        type="text"
        placeholder="Author name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <input
        type="number"
        placeholder="Year"
        value={year}
        onChange={(e) => setYear(parseInt(e.target.value))}
        className="border p-2 w-full rounded"
      />
      <button className="bg-green-600 text-white px-4 py-2 rounded w-full">
        Add Book
      </button>
    </form>
  );
};

export default BookForm;
import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-4xl font-bold mb-6">📚 Library Management System</h1>
      <Link
        to="/manage"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow"
      >
        Go to Library
      </Link>
    </div>
  );
};

export default Home;
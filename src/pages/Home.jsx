import React, { useState, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";

function Home() {
  const [userName, setUserName] = useState("");
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [message, setMessage] = useState("your short URL appears here...");

  useEffect(() => {
    const storedUserName = localStorage.getItem("userName");
    setUserName(storedUserName || "Guest");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url) {
      setMessage("Please enter a link!");
      setShortUrl("");
      return;
    }
    // Dummy shortener logic
    setShortUrl(
      `http://localhost:3000/${Math.random().toString(36).substring(2, 8)}`
    );
    setMessage("");
  };

  return (
    <div className="container mx-auto pt-20 flex flex-col justify-center min-h-screen">
      <p className="text-green-500 text-center text-xl md:text-2xl font-bold mb-3">
        Welcome ✌
      </p>
      <h1 className="text-white text-center text-3xl md:text-5xl font-bold">
        <FaUserCircle className="inline-block mr-3" />
        {userName}
      </h1>
      <div className="mt-6 p-3">
        <form
          className="flex justify-center gap-2 text-white"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            className="w-full px-3 bg-transparent border-b-2 focus:outline-none focus:border-b-green-600 border-b-white"
            name="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter a link..."
          />
          <button
            type="submit"
            className="px-6 py-3 font-semibold bg-green-600 rounded-lg hover:scale-105 transition-all duration-100 text-black"
          >
            Shrink
          </button>
        </form>
      </div>
      <div className="bg-slate-700 px-3 py-4 mx-3 my-5 text-white rounded-lg ">
        {shortUrl ? (
          <a
            href={shortUrl}
            className="font-semibold cursor-pointer text-yellow-400"
          >
            {shortUrl}
          </a>
        ) : (
          <span className="opacity-50">{message}</span>
        )}
      </div>
    </div>
  );
}

export default Home;

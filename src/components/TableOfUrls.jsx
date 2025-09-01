import { useState, useEffect } from "react";
import SingleUrlBox from "./SingleUrlBox";
import { useNavigate } from "react-router-dom";

function TableOfUrls() {
  const [allUrlData, setAllUrlData] = useState(["dummy"]);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate loading and then show dummy URLs
    setTimeout(() => {
      setAllUrlData([
        {
          _id: "1",
          originalUrl: "https://www.example.com",
          shortUrl: "http://localhost:3000/abc123",
          createdAt: "2025-09-01T10:00:00Z",
          expiresAt: "2025-09-02T10:00:00Z",
        },
        {
          _id: "2",
          originalUrl: "https://www.google.com",
          shortUrl: "http://localhost:3000/xyz789",
          createdAt: "2025-09-01T11:00:00Z",
          expiresAt: "2025-09-02T11:00:00Z",
        },
      ]);
    }, 1000);
  }, []);

  if (allUrlData[0] === "dummy") {
    return (
      <h2 className="text-center text-white font-semibold text-2xl mb-8">
        Loading...
      </h2>
    );
  } else if (allUrlData.length === 0) {
    return (
      <div>
        <h2 className="text-center text-white font-semibold text-2xl mb-8">
          You don't have any short URLs
        </h2>
        <button
          className="px-4 py-2 bg-green-500 mx-auto block rounded-lg font-semibold text-black"
          onClick={() => navigate("/")}
        >
          Create my short URLs
        </button>
      </div>
    );
  }
  return (
    <div>
      <h2 className="text-center text-white font-semibold text-2xl mb-8">
        Your URLs
      </h2>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-4 container mx-auto font-semibold">
        {allUrlData.map((singleUrl) => (
          <SingleUrlBox
            singleUrl={singleUrl}
            urlData={() => {}}
            key={singleUrl._id}
          />
        ))}
      </div>
    </div>
  );
}

export default TableOfUrls;

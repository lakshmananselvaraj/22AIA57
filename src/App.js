import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import YourUrls from "./pages/YourUrls";
import Login from "./pages/Login";

import { DataProvider } from "./Context";

function App() {
  return (
    <div className="min-h-screen bg-slate-900">
      <DataProvider>
        <Routes>
          <Route path="/log-in" element={<Login />} />
          <Route path="/" element={<Navbar />}>
            <Route index element={<Home />} />
            <Route path="yourUrls" element={<YourUrls />} />
          </Route>

          <Route path="*" element={<h1>Not found</h1>} />
        </Routes>
      </DataProvider>
    </div>
  );
}

export default App;

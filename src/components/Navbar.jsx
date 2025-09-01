import { Link, Outlet } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div className="bg-slate-700 fixed w-screen z-20">
        <div className="h-16 flex items-center justify-between container mx-auto">
          <div className="ml-5 md:ml-0">
            <h1 className="text-white font-bold text-2xl">
              <Link to="/">URL shortner</Link>
            </h1>
          </div>
          <ul className="text-white flex gap-4 font-semibold">
            <li className="py-2">
              <Link to="/">Dashboard</Link>
            </li>
            <li className="py-2">
              <Link to="/yourUrls">Your URLs</Link>
            </li>
            <li className="py-2">
              <Link to="/log-in">Login</Link>
            </li>
          </ul>
        </div>
      </div>
      <Outlet />
    </>
  );
}

export default Navbar;

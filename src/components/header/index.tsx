import { memo } from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-indigo-500 via-purple-500">
      <nav className="max-w-6xl mx-auto flex justify-center md:justify-between items-center px-6 py-4">
        <h1 className="text-white font-bold text-2xl tracking-wide hidden md:block">
          Teacher
        </h1>

        <ul className="flex gap-6">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-white text-purple-600 shadow-md'
                    : 'text-white hover:bg-white/50'
                }`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-white text-purple-600 shadow-md'
                    : 'text-white hover:bg-white/20'
                }`
              }
            >
              About
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default memo(Header);

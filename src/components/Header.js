import "./Header.css";
import { Link } from "react-router-dom";

import {
  FiGlobe,
  FiMenu,
  FiSearch,
} from "react-icons/fi";

import { FaHome } from "react-icons/fa";

export default function Header() {
  return (
    <header className="header">

      <div className="headerInner">

        <Link
          to="/"
          className="logo"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg"
            alt="Airbnb"
          />
        </Link>

        <div className="searchBar">

          <button className="whereBtn">

            <FaHome className="homeIcon" />

            <p>Anywhere</p>

          </button>

          <span></span>

          <button>
            Anytime
          </button>

          <span></span>

          <button className="guestBtn">
            Add guests
          </button>

          <button className="searchIcon">
            <FiSearch
              size={14}
              strokeWidth={3}
            />
          </button>

        </div>

        <div className="headerRight">

          <button className="hostBtn">
            Become a host
          </button>

          <button className="iconBtn">
            <FiGlobe />
          </button>

          <button className="menuBtn">
            <FiMenu />
          </button>

        </div>

      </div>

    </header>
  );
}
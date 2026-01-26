import Link from "next/link";
import { useRouter } from "next/router";
import { useStateContext } from "../state/State";
import { useState } from "react";

export default function Navbar() {
  const { setLanguage, setSearch } = useStateContext();
  const [localSearch, setLocalSearch] = useState("");
  const router = useRouter();

  function postSearch(e) {
    e.preventDefault();
    setSearch(localSearch);
    router.push({ pathname: "/search", query: { q: localSearch } });
    setLocalSearch("");
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark background sticky-top">
      <div className="container-fluid">
        <Link
          href="/"
          className="navbar-brand text-light"
          onClick={() => setSearch("")}
        >
          NewsApp
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link href="/All" className="nav-link text-light">
                All
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/Politics" className="nav-link text-light">
                Politics
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/Crime" className="nav-link text-light">
                Crime
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/Education" className="nav-link text-light">
                Education
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/Entertainment" className="nav-link text-light">
                Entertainment
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/World" className="nav-link text-light">
                World
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/India" className="nav-link text-light">
                India
              </Link>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link text-light dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Other
              </button>

              <ul className="dropdown-menu dropdown-menu-dark">
                <li>
                  <Link href="/Stock" className="dropdown-item">
                    Stock
                  </Link>
                </li>
                <li>
                  <Link href="/Sports" className="dropdown-item">
                    Sports
                  </Link>
                </li>
                <li>
                  <Link href="/Circket" className="dropdown-item">
                    Circket
                  </Link>
                </li>
                <li>
                  <Link href="/T20" className="dropdown-item">
                    T20
                  </Link>
                </li>
                <li>
                  <Link href="/Science" className="dropdown-item">
                    Science
                  </Link>
                </li>
                <li>
                  <Link href="/Technology" className="dropdown-item">
                    Technology
                  </Link>
                </li>
                <li>
                  <Link href="/Jokes" className="dropdown-item">
                    Jokes
                  </Link>
                </li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link text-light dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Language
              </button>

              <ul className="dropdown-menu dropdown-menu-dark">
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => setLanguage("hi")}
                  >
                    Hindi
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => setLanguage("en")}
                  >
                    English
                  </button>
                </li>
              </ul>
            </li>
          </ul>
          <form
            className="d-flex"
            role="search"
            onSubmit={(e) => postSearch(e)}
          >
            <input
              className="form-control me-2"
              name="search"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-light" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}

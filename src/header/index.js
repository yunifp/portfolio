import React, { useState, useEffect } from "react";
import "./style.css";
import { VscGrabber, VscClose } from "react-icons/vsc";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { logotext, socialprofils } from "../content_option";
import Themetoggle from "../components/themetoggle";

const NAV_ITEMS = [
  { label: "Home", sectionId: "home", path: "/" },
  { label: "Portfolio", sectionId: "home-portfolio", path: "/portfolio" },
  { label: "Experience", sectionId: "home-experience", path: "/about" },
  { label: "Certificate", sectionId: "home-certificate", path: "/certificate" },
  { label: "About", sectionId: "home-about", path: "/about" },
  { label: "Contact", sectionId: "home-contact", path: "/contact" },
  { label: "My Motorcycles", path: "/motorcycles", routeOnly: true },
];

const Headermain = () => {
  const [isActive, setActive] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const handleToggle = () => {
    setActive((prev) => {
      const next = !prev;
      if (!next) {
        document.body.classList.add("ovhidden");
      } else {
        document.body.classList.remove("ovhidden");
      }
      return next;
    });
  };

  const closeMobileMenu = () => {
    setActive(true);
    document.body.classList.remove("ovhidden");
  };

  const handleNavClick = (e, item) => {
    e.preventDefault();
    closeMobileMenu();

    if (item.routeOnly) {
      navigate(item.path);
      return;
    }

    if (location.pathname === "/") {
      if (item.sectionId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(item.sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    } else {
      navigate("/", { state: { scrollTo: item.sectionId } });
    }
  };

  useEffect(() => {
    const handleOpenFromHome = () => {
      if (isActive) {
        handleToggle();
      }
    };

    window.addEventListener("open-sidebar", handleOpenFromHome);

    return () => {
      window.removeEventListener("open-sidebar", handleOpenFromHome);
    };
  }, [isActive]);

  return (
    <>
      <header className="fixed-top site__header">
        <div className="d-flex align-items-center justify-content-between header__bar">
          <Link
            className="navbar-brand nav_ac"
            to="/"
            onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
          >
            {logotext}
          </Link>

          <nav className="desktop_nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.routeOnly ? item.path : `#${item.sectionId}`}
                className="desktop_nav_link"
                onClick={(e) => handleNavClick(e, item)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="d-flex align-items-center">
            <Themetoggle />
            <button
              className="menu__button nav_ac mobile_only_menu"
              onClick={handleToggle}
              aria-label="Toggle navigation menu"
            >
              {!isActive ? <VscClose /> : <VscGrabber />}
            </button>
          </div>
        </div>

        <div className={`site__navigation ${!isActive ? "menu__opend" : ""}`}>
          <div className="bg__menu h-100">
            <div className="menu__wrapper">
              <div className="menu__container p-3">
                <ul className="the_menu">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.label} className="menu_item">
                      <a
                        href={item.routeOnly ? item.path : `#${item.sectionId}`}
                        onClick={(e) => handleNavClick(e, item)}
                        className="my-3"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="menu_footer d-flex flex-column flex-md-row justify-content-between align-items-md-center position-absolute w-100 p-3">
            <div className="d-flex">
              {socialprofils.linkedin && (
                <a href={socialprofils.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              )}
              {socialprofils.github && (
                <a href={socialprofils.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              )}
              {socialprofils.instagram && (
                <a href={socialprofils.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              )}
            </div>
            <p className="copyright m-0">copyright __ {logotext}</p>
          </div>
        </div>
      </header>
      <div className="br-top"></div>
      <div className="br-bottom"></div>
      <div className="br-right"></div>
      <div className="br-left"></div>
    </>
  );
};

export default Headermain;

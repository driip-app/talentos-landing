import { useState, useEffect } from "react";
import StaggeredMenu from "./StaggeredMenu";

const LOGIN_URL = "https://app.driip.ai/login";

const mobileMenuItems = [
  { label: "Overview", ariaLabel: "Watch the product overview", link: "#product" },
  { label: "Agents", ariaLabel: "Meet the agents", link: "#platform" },
  { label: "Superpowers", ariaLabel: "See what the agents can do", link: "#features" },
  { label: "Users", ariaLabel: "See who Driip is for", link: "#personas" },
  { label: "Start Your First Role Free", ariaLabel: "Log in or sign up to Driip", link: LOGIN_URL },
];

export default function Nav() {
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpenColor, setMenuOpenColor] = useState("");

  useEffect(() => {
    setMenuOpenColor(getComputedStyle(document.documentElement).getPropertyValue("--dark").trim());
    const check = () => setIsMobile(window.innerWidth <= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (isMobile) {
    return (
      <StaggeredMenu
        isFixed
        position="right"
        items={mobileMenuItems}
        displaySocials={false}
        displayItemNumbering
        menuButtonColor="#fff"
        openMenuButtonColor={menuOpenColor || undefined}
        changeMenuColorOnOpen
        colors={["#9F73E6", "#6342AC"]}
        accentColor="#9F73E6"
        logoUrl="/images/driip-logo.png"
      />
    );
  }

  return (
    <nav>
      <a href="#top" className="nav-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/driip-logo.png" alt="Driip Inc." style={{ mixBlendMode: "screen" }} />
      </a>
      <div className="nav-links">
        <a href="#product">Overview</a>
        <a href="#platform">Agents</a>
        <a href="#features">Superpowers</a>
        <a href="#personas">Users</a>
      </div>
      <a href={LOGIN_URL} className="nav-cta" style={{ fontFamily: "'Inter', sans-serif", textTransform: "none" }}>Start Your First Role Free</a>
    </nav>
  );
}

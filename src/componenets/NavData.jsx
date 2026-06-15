import { ListX, Menu } from "lucide-react";
import Link from "./Link";
import { useState } from "react";

const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Contact",
    path: "/contact",
  },
];
const NavData = () => {
  const Links = navLinks.map((link) => <Link link={link}></Link>);
  const [show, setShow] = useState(false);
  return (
    <div className="flex items-center justify-between mx-4 mt-4">
      <span className="flex gap-2" onClick={() => setShow(!show)}>
        {show ? (
          <ListX className="md:hidden cursor-pointer active:bg-blue-200"></ListX>
        ) : (
          <Menu className="md:hidden cursor-pointer active:bg-blue-200"></Menu>
        )}
        <h3>My Navbar</h3>
        <ul className={`md:hidden absolute duration-300 ${show ? "top-14 left-5" : "-top-64"}`}>{Links}</ul>
      </span>

      <ul className="hidden md:flex gap-2">{Links}</ul>
      <button className="btn">Sign in</button>
    </div>
  );
};

export default NavData;

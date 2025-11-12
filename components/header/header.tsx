import Link from "next/link";
import Image from "next/image";

import logo from "@/assets/logo.png";

import classes from "./header.module.css";
import Navlink from "./navlink";


function Header() {
  return (
    <>
      <header className={classes.header}>
        <Link className={classes.logo} href={"/"}>
          <Image priority loading="eager" src={logo.src} alt="logo" width={logo.width} height={logo.height} />
          NextLevel food
        </Link>

        <nav className={classes.nav}>
          <ul>
            <li>
              <Navlink href={"/meals"}>Browse Meals</Navlink>
            </li>
            <li>
              <Navlink href={"/community"}>Foodies Community</Navlink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;
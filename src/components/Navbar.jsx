import React from "react";
import styles from "../css/Nav.module.css";

import {
  FaBars,
  FaSearch,
  FaMicrophone,
  FaBell,
  FaUserCircle
} from "react-icons/fa";

import { MdVideoCall } from "react-icons/md";

const Navbar = ({setToggle, toggle}) => {
  console.log(toggle);

  return (
    <nav className={styles.navbar}>

      <div className={styles.left}>

        <FaBars className={styles.icon} />

        <h2 className={styles.logo}>
          YouTube
        </h2>

      </div>

      {/* Center Section */}
      <div className={styles.center}>

        <input
          type="text"
          placeholder="Search"
          className={styles.search}
        />

        <button className={styles.searchBtn}>
          <FaSearch />
        </button>

        <button className={styles.micBtn}>
          <FaMicrophone />
        </button>

      </div>

      {/* Right Section */}

      <div className={styles.right}>

        <MdVideoCall className={styles.icon} />

        <FaBell className={styles.icon} />

        <FaUserCircle className={styles.profile} />

      </div>

    </nav >
  );
};

export default Navbar;
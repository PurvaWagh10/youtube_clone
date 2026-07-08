import React from "react";
import Style from "../css/Sidebar.module.css";

import {
  FaHome,
  FaFire,
  FaVideo,
  FaYoutube,
  FaHistory,
  FaClock,
  FaThumbsUp,
  FaMusic,
  FaGamepad,
  FaTrophy,
  FaNewspaper,
  FaGraduationCap,
  FaLaptopCode,
  FaUtensils,
  FaPlane,
  FaLaugh,
  FaFilm,
  FaBook,
  FaMobileAlt,
  FaCar,
  FaPaw,
  FaCog,
  FaQuestionCircle,
  FaCommentDots,
} from "react-icons/fa";

const Sidebar = ({ toggle }) => {
  console.log(toggle);
  return (
    <aside className={`${Style.sidebar} ${toggle ? Style.open : Style.close}`}>

      <div className={Style.item}>
        <FaHome />
        {toggle && <span>Home</span>}
      </div>

      <div className={Style.item}>
        <FaFire />
        {toggle && <span>Trending</span>}
      </div>

      <div className={Style.item}>
        <FaVideo />
        {toggle && <span>Shorts</span>}
      </div>

      <div className={Style.item}>
        <FaYoutube />
        {toggle && <span>Subscriptions</span>}
      </div>

      <hr />

      <div className={Style.item}>
        <FaHistory />
        {toggle && <span>History</span>}
      </div>

      <div className={Style.item}>
        <FaVideo />
        {toggle && <span>Your Videos</span>}
      </div>

      <div className={Style.item}>
        <FaClock />
        {toggle && <span>Watch Later</span>}
      </div>

      <div className={Style.item}>
        <FaThumbsUp />
        {toggle && <span>Liked Videos</span>}
      </div>

      <hr />

      {toggle && <h3 className={Style.heading}>Explore</h3>}

      <div className={Style.item}>
        <FaMusic />
        {toggle && <span>Music</span>}
      </div>

      <div className={Style.item}>
        <FaGamepad />
        {toggle && <span>Gaming</span>}
      </div>

      <div className={Style.item}>
        <FaTrophy />
        {toggle && <span>Sports</span>}
      </div>

      <div className={Style.item}>
        <FaNewspaper />
        {toggle && <span>News</span>}
      </div>

      <div className={Style.item}>
        <FaGraduationCap />
        {toggle && <span>Learning</span>}
      </div>

      <div className={Style.item}>
        <FaLaptopCode />
        {toggle && <span>Coding</span>}
      </div>

      <div className={Style.item}>
        <FaUtensils />
        {toggle && <span>Cooking</span>}
      </div>

      <div className={Style.item}>
        <FaPlane />
        {toggle && <span>Travel</span>}
      </div>

      <div className={Style.item}>
        <FaLaugh />
        {toggle && <span>Comedy</span>}
      </div>

      <div className={Style.item}>
        <FaFilm />
        {toggle && <span>Movies</span>}
      </div>

      <div className={Style.item}>
        <FaBook />
        {toggle && <span>Education</span>}
      </div>

      <div className={Style.item}>
        <FaMobileAlt />
        {toggle && <span>Technology</span>}
      </div>

      <div className={Style.item}>
        <FaCar />
        {toggle && <span>Automobiles</span>}
      </div>

      <div className={Style.item}>
        <FaPaw />
        {toggle && <span>Pets & Animals</span>}
      </div>

      <hr />

      <div className={Style.item}>
        <FaCog />
        {toggle && <span>Settings</span>}
      </div>

      <div className={Style.item}>
        <FaQuestionCircle />
        {toggle && <span>Help</span>}
      </div>

      <div className={Style.item}>
        <FaCommentDots />
        {toggle && <span>Feedback</span>}
      </div>

    </aside>
  );
};

export default Sidebar;
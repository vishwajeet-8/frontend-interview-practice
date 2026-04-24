import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="flex gap-3">
      <Link to={"/"}>Home</Link>
      <Link to={"/posts"}>Posts</Link>
    </div>
  );
};

export default Header;

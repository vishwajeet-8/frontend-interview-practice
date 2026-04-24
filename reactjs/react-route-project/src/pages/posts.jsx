import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Post from "./post";
import PostCard from "../components/postCard";

const Posts = () => {
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  useEffect(() => {
    const fetchUrl = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      setPosts(data);
    };
    fetchUrl();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("login");
    navigate("/auth/login");
  };
  return (
    <div>
      posts
      <button onClick={() => navigate(-1)}>Back</button>
      {posts.map((post) => {
        return (
          <Link to={`/post/${post.id}`} key={post.id}>
            <PostCard post={post} />
          </Link>
        );
      })}
      <button onClick={handleLogout}>logout</button>
    </div>
  );
};

export default Posts;

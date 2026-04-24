import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const PostCard = ({ post }) => {
  const [newPost, setNewPost] = useState([]);
  const handleFetch = async () => {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${post.id}`,
      {
        method: "GET",
      }
    );
    const data = await res.json();
    console.log(data);
    setNewPost(data);
  };
  return (
    <div className="postCard">
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  );
};

export default PostCard;

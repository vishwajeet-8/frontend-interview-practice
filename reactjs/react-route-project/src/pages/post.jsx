import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Post = () => {
  const { id } = useParams();
  const [post, setPost] = useState([]);
  const [comments, setComments] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const handleFetch = async () => {
      const fetch1 = fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "GET",
      });
      const fetch2 = fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}/comments`,
        { method: "GET" }
      );
      const [postRes, commentRes] = await Promise.all([fetch1, fetch2]);
      const postData = await postRes.json();
      const commentData = await commentRes.json();
      setPost(postData);
      setComments(commentData);
      console.log(commentData);
    };

    handleFetch();
  }, [id]);
  return (
    <div className="postCard">
      <button onClick={() => navigate(-1)}>Back</button>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <div>
        <h3>Comments</h3>
        {comments.map((comment) => {
          return (
            <div key={comment.id} className="commnets">
              <p>{comment.body}</p>
              <div>
                <span>{comment.name}</span>
                <span>{comment.email}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Post;

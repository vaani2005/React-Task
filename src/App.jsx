import "./index.css";
import React, { useEffect, useState, useMemo } from "react";
export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) {
          throw new Error("Error ");
        }
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError("error");
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const filteredPosts = useMemo(() => {
    return posts
      .filter((post) => post.title.toLowerCase().includes(search.toLowerCase()))
      .slice(0, 10);
  }, [posts, search]);

  if (loading) return <p>Loading</p>;
  if (error) return <p>{error}</p>;
  return (
    <div>
      <h2>Posts</h2>
      <input
        type="text"
        placeholder="Search by title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredPosts.length > 0 ? (
        filteredPosts.map((post) => (
          <div>
            <h4>Title : {post.title}</h4>
            <p>Body : {post.body}</p>
          </div>
        ))
      ) : (
        <p>No posts found</p>
      )}
    </div>
  );
}

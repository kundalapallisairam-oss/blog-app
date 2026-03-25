 import { useEffect, useState } from "react";

function Blog({ setIsLoggedIn }) {
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const token = localStorage.getItem("token");

  // 🔐 Fetch blogs (protected)
  const fetchBlogs = async () => {
    const res = await fetch("/blogs", {
      headers: {
        Authorization: token,
      },
    });
    const data = await res.json();
    setBlogs(data);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // ➕ Add blog
  const addBlog = async () => {
    await fetch("/blogs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ title, content }),
    });

    setTitle("");
    setContent("");
    fetchBlogs();
  };

  // ❌ Delete blog
  const deleteBlog = async (id) => {
    await fetch(`/blogs/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: token,
      },
    });
    fetchBlogs();
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("token"); // token delete
    setIsLoggedIn(false);             // app state reset
  };

  return (
    <div style={{ padding: "20px" }}>
      
      {/* 🔴 Logout Button */}
      <button
        onClick={handleLogout}
        style={{ background: "red", color: "white", padding: "10px" }}
      >
        Logout 🚪
      </button>

      <h1>📝 Blog App</h1>

      {/* Form */}
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <br /><br />

      <button onClick={addBlog}>Publish</button>

      <hr />

      {/* Blogs */}
      {blogs.map((blog) => (
        <div key={blog.id}>
          <h3>{blog.title}</h3>
          <p>{blog.content}</p>

          <button onClick={() => deleteBlog(blog.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Blog;
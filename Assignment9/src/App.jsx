
import { useEffect, useState } from "react";
import {
  Search, Plus, Pencil, Trash2, BookOpen,
  Clock, Tag, X, FileText
} from "lucide-react";
import "./App.css";

const initialPosts = [
  {
    id: 1,
    title: "The Future of Technology",
    category: "Technology",
    author: "Admin",
    date: "2026-12-01",
    content: "Technology continues to transform our world. From artificial intelligence to cloud computing, innovation is changing how we work and communicate.",
  },
  {
    id: 2,
    title: "Tips for Student Productivity",
    category: "Education",
    author: "Admin",
    date: "2026-12-02",
    content: "Good time management, regular breaks and clear goals can help students become more productive and achieve better academic results.",
  },
  {
    id: 3,
    title: "Exploring Creative Ideas",
    category: "Lifestyle",
    author: "Admin",
    date: "2026-12-03",
    content: "Creativity helps us discover new perspectives. Reading, writing and exploring new experiences can inspire fresh ideas.",
  }
];

function App() {
  const [posts, setPosts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("blogPosts")) || initialPosts;
    } catch {
      return initialPosts;
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    category: "Technology",
    content: ""
  });

  useEffect(() => {
    localStorage.setItem("blogPosts", JSON.stringify(posts));
  }, [posts]);

  const filteredPosts = posts.filter(post =>
    (category === "All" || post.category === category) &&
    (post.title.toLowerCase().includes(search.toLowerCase()) ||
     post.content.toLowerCase().includes(search.toLowerCase()))
  );

  function openCreate() {
    setEditingId(null);
    setForm({ title: "", category: "Technology", content: "" });
    setShowForm(true);
  }

  function openEdit(post) {
    setEditingId(post.id);
    setForm({
      title: post.title,
      category: post.category,
      content: post.content
    });
    setShowForm(true);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    if (editingId) {
      setPosts(prev => prev.map(post =>
        post.id === editingId
          ? { ...post, ...form }
          : post
      ));
    } else {
      setPosts(prev => [{
        id: Date.now(),
        ...form,
        author: "Admin",
        date: new Date().toISOString().slice(0, 10)
      }, ...prev]);
    }

    setShowForm(false);
    setEditingId(null);
  }

  function deletePost(id) {
    if (window.confirm("Are you sure you want to delete this post?")) {
      setPosts(prev => prev.filter(post => post.id !== id));
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><BookOpen size={23} /></div>
          <span>InkSpace</span>
        </div>

        <p className="side-label">WORKSPACE</p>
        <div className="nav active"><FileText size={18}/> All Posts</div>
        <div className="nav"><BookOpen size={18}/> My Blog</div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">A</div>
            <div>
              <strong>Admin</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">CONTENT MANAGEMENT</p>
            <h1>Blog Dashboard</h1>
            <p className="subtitle">Create, manage and share your stories.</p>
          </div>

          <button className="create-btn" onClick={openCreate}>
            <Plus size={18}/> Create Post
          </button>
        </header>

        <section className="welcome">
          <div>
            <span className="welcome-tag">YOUR CREATIVE SPACE</span>
            <h2>Every great idea deserves a story.</h2>
            <p>Manage your thoughts, publish your ideas and inspire readers.</p>
          </div>
          <div className="welcome-icon"><BookOpen size={65}/></div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon purple"><FileText/></div>
            <div><p>Total Posts</p><h2>{posts.length}</h2></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green"><Tag/></div>
            <div><p>Categories</p><h2>{new Set(posts.map(p => p.category)).size}</h2></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange"><Clock/></div>
            <div><p>Recent Posts</p><h2>{posts.filter(p => {
              const d = new Date(p.date + "T00:00:00");
              const now = new Date();
              const diff = (now - d) / 86400000;
              return diff >= 0 && diff <= 7;
            }).length}</h2></div>
          </div>
        </section>

        <section className="posts-section">
          <div className="section-heading">
            <div>
              <h2>All Blog Posts</h2>
              <p>Manage your published content</p>
            </div>
          </div>

          <div className="toolbar">
            <div className="search-box">
              <Search size={18}/>
              <input
                placeholder="Search articles..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <select value={category} onChange={e => setCategory(e.target.value)}>
              <option value="All">All Categories</option>
              <option value="Technology">Technology</option>
              <option value="Education">Education</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Business">Business</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="posts-grid">
            {filteredPosts.length > 0 ? filteredPosts.map(post => (
              <article className="post-card" key={post.id}>
                <div className="post-top">
                  <span className="post-category">{post.category}</span>
                  <span className="post-date">{post.date}</span>
                </div>

                <h3>{post.title}</h3>
                <p className="post-content">{post.content}</p>

                <div className="post-footer">
                  <span className="author">By {post.author}</span>
                  <div className="actions">
                    <button title="Edit post" onClick={() => openEdit(post)}>
                      <Pencil size={16}/>
                    </button>
                    <button title="Delete post" onClick={() => deletePost(post.id)}>
                      <Trash2 size={16}/>
                    </button>
                  </div>
                </div>
              </article>
            )) : (
              <div className="empty-state">
                <BookOpen size={40}/>
                <h3>No posts found</h3>
                <p>Try another search or create a new blog post.</p>
              </div>
            )}
          </div>
        </section>

        {showForm && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <div>
                  <h2>{editingId ? "Edit Blog Post" : "Create New Post"}</h2>
                  <p>Share your ideas with the world.</p>
                </div>
                <button className="close-btn" onClick={() => setShowForm(false)}>
                  <X/>
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <label>Post Title</label>
                <input
                  value={form.title}
                  onChange={e => setForm({...form, title: e.target.value})}
                  placeholder="Enter your blog title"
                  required
                />

                <label>Category</label>
                <select
                  value={form.category}
                  onChange={e => setForm({...form, category: e.target.value})}
                >
                  <option>Technology</option>
                  <option>Education</option>
                  <option>Lifestyle</option>
                  <option>Business</option>
                  <option>Other</option>
                </select>

                <label>Content</label>
                <textarea
                  rows="7"
                  value={form.content}
                  onChange={e => setForm({...form, content: e.target.value})}
                  placeholder="Write your blog content here..."
                  required
                />

                <div className="modal-actions">
                  <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="create-btn">
                    {editingId ? "Save Changes" : "Publish Post"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <footer>InkSpace © {new Date().getFullYear()} · Where ideas become stories.</footer>
      </main>
    </div>
  );
}

export default App;

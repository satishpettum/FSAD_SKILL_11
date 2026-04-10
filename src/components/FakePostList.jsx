import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get("https://dummyjson.com/posts");
      setPosts(response.data.posts || []);
    } catch (err) {
      setError(err.message || "Failed to load posts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div className="page">
      <div className="card">
        <h2>Fake API Posts</h2>
        <p>Data source: DummyJSON</p>

        <button className="refresh-btn" type="button" onClick={loadPosts}>
          Refresh
        </button>

        {loading && <p className="status">Loading posts...</p>}
        {error && <p className="status error">{error}</p>}

        {!loading && !error && (
          <div className="posts-wrap">
            {posts.slice(0, 10).map((post) => (
              <article className="post-card" key={post.id}>
                <h3>{post.title}</h3>
                <p>{post.body}</p>
              </article>
            ))}
          </div>
        )}

        <Link className="back-link" to="/">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default FakePostList;

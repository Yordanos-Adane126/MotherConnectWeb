
import { useState } from "react";
import Navigation from "./navigation.jsx";
import Footer from "./footer.jsx";
import { useConnections } from "./connectionContext.jsx";

function Home() {
  const {
    posts,
    setPosts,
    increasePostCount,
    decreasePostCount,
  } = useConnections();

  const [search, setSearch] = useState("");
  const [newPost, setNewPost] = useState("");
  const [commentInputs, setCommentInputs] = useState({});
  const [showPostForm, setShowPostForm] = useState(false);

  const filteredPosts = posts.filter((post) => {
    const searchText = search.toLowerCase();

    return (
      post.name.toLowerCase().includes(searchText) ||
      post.content.toLowerCase().includes(searchText) ||
      post.category.toLowerCase().includes(searchText)
    );
  });

  function handleLike(postId) {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  }

  function handleCreatePost(event) {
    event.preventDefault();

    if (!newPost.trim()) return;

    const post = {
      id: Date.now(),
      name: "You",
      time: "Just now",
      avatar: "👩🏻",
      category: "Community Member",
      content: newPost.trim(),
      likes: 0,
      liked: false,
      comments: [],
    };

    setPosts((currentPosts) => [post, ...currentPosts]);
    increasePostCount();
    setNewPost("");
    setShowPostForm(false);
  }

  function handleDeletePost(postId) {
    const postToDelete = posts.find((post) => post.id === postId);

    if (!postToDelete || postToDelete.name !== "You") return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmed) return;

    setPosts((currentPosts) =>
      currentPosts.filter((post) => post.id !== postId)
    );

    decreasePostCount();

    setCommentInputs((currentInputs) => {
      const updatedInputs = { ...currentInputs };
      delete updatedInputs[postId];
      return updatedInputs;
    });
  }

  function handleComment(event, postId) {
    event.preventDefault();

    const text = (commentInputs[postId] || "").trim();

    if (!text) return;

    const comment = {
      id: Date.now(),
      name: "You",
      text,
    };

    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, comment] }
          : post
      )
    );

    setCommentInputs((currentInputs) => ({
      ...currentInputs,
      [postId]: "",
    }));
  }

  return (
    <div className="motherconnect-page">
      <Navigation />

      <main className="home-container">
        <section className="home-welcome">
          <div>
            <p className="welcome-label">
              YOUR VILLAGE, YOUR COMMUNITY 💗
            </p>

            <h1>Welcome to MotherConnect!</h1>

            <p>
              Motherhood is easier when we support each other.
              Connect, share, and grow together.
            </p>
          </div>

          <div className="welcome-illustration" aria-hidden="true">
            🤱🏽
          </div>
        </section>

        <div className="home-layout">
          <aside className="home-sidebar">
            <div className="sidebar-card">
              <h3>Your Community</h3>

              <p>
                Find support, friendship, and helpful ideas from other moms.
              </p>

              <a href="/discover" className="sidebar-link">
                Discover Mothers →
              </a>

              <a href="/borrow" className="sidebar-link">
                Browse Baby Items →
              </a>

              <a href="/meetups" className="sidebar-link">
                Find Meetups →
              </a>
            </div>

            <div className="sidebar-card community-tip">
              <span className="tip-icon">🌷</span>

              <h3>A Little Reminder</h3>

              <p>
                Every mother's journey is different. Be kind to yourself
                and celebrate your little wins.
              </p>
            </div>
          </aside>

          <section className="home-feed">
            <div className="feed-heading">
              <div>
                <h2>Community Feed</h2>
                <p>See what's happening with your mom community.</p>
              </div>

              <button
                type="button"
                className="create-post-button"
                onClick={() => setShowPostForm(!showPostForm)}
              >
                + Create Post
              </button>
            </div>

            <div className="feed-search">
              <span aria-hidden="true">🔍</span>

              <input
                type="search"
                placeholder="Search mothers, posts, or topics..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search community posts"
              />
            </div>

            {showPostForm && (
              <form
                className="create-post-card"
                onSubmit={handleCreatePost}
              >
                <h3>Share with your community 💗</h3>

                <textarea
                  value={newPost}
                  onChange={(event) => setNewPost(event.target.value)}
                  placeholder="What's on your mind, mom?"
                  rows={4}
                  required
                />

                <div className="post-form-actions">
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => {
                      setShowPostForm(false);
                      setNewPost("");
                    }}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="create-post-button"
                  >
                    Share Post
                  </button>
                </div>
              </form>
            )}

            <div className="posts-list">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <article className="post-card" key={post.id}>
                    <div className="post-header">
                      <div className="post-avatar">
                        {post.avatar}
                      </div>

                      <div className="post-author">
                        <h3>{post.name}</h3>

                        <p>
                          {post.category} · {post.time}
                        </p>
                      </div>

                      {post.name === "You" ? (
                        <button
                          type="button"
                          className="post-delete-button"
                          onClick={() => handleDeletePost(post.id)}
                          aria-label="Delete your post"
                          title="Delete post"
                        >
                          🗑️ Delete
                        </button>
                      ) : (
                        <span className="post-heart" aria-hidden="true">
                          ♡
                        </span>
                      )}
                    </div>

                    <p className="post-content">{post.content}</p>

                    <div className="post-stats">
                      <span>
                        {post.likes}{" "}
                        {post.likes === 1 ? "like" : "likes"}
                      </span>

                      <span>
                        {post.comments.length}{" "}
                        {post.comments.length === 1
                          ? "comment"
                          : "comments"}
                      </span>
                    </div>

                    <div className="post-actions">
                      <button
                        type="button"
                        className={`post-action ${
                          post.liked ? "liked" : ""
                        }`}
                        onClick={() => handleLike(post.id)}
                        aria-pressed={post.liked}
                      >
                        {post.liked ? "❤️ Liked" : "♡ Like"}
                      </button>

                      <button
                        type="button"
                        className="post-action"
                        onClick={() =>
                          document
                            .getElementById(`comment-${post.id}`)
                            ?.focus()
                        }
                      >
                        💬 Comment
                      </button>
                    </div>

                    {post.comments.length > 0 && (
                      <div className="comments-list">
                        {post.comments.map((comment) => (
                          <div className="comment" key={comment.id}>
                            <strong>{comment.name}</strong>
                            <p>{comment.text}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <form
                      className="comment-form"
                      onSubmit={(event) =>
                        handleComment(event, post.id)
                      }
                    >
                      <input
                        id={`comment-${post.id}`}
                        type="text"
                        value={commentInputs[post.id] || ""}
                        onChange={(event) =>
                          setCommentInputs((currentInputs) => ({
                            ...currentInputs,
                            [post.id]: event.target.value,
                          }))
                        }
                        placeholder="Write a supportive comment..."
                        aria-label={`Comment on ${post.name}'s post`}
                      />

                      <button type="submit" aria-label="Send comment">
                        Send
                      </button>
                    </form>
                  </article>
                ))
              ) : (
                <div className="empty-feed">
                  <span>🌸</span>
                  <h3>No posts found</h3>

                  <p>
                    Try another search or be the first to share something
                    with your community.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Home;

import React, { useState } from "react";

function PostComposer() {
  const platformLimits = {
    Twitter: 280,
    Facebook: 5000,
    Instagram: 2200,
    LinkedIn: 3000,
  };

  const [platform, setPlatform] = useState("Twitter");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const limit = platformLimits[platform];
  const characterCount = content.length;
  const remaining = limit - characterCount;

  return (
    <div className="container">
      <h1>Social Media Post Composer</h1>

      <label>Select Platform</label>

      <select
        value={platform}
        onChange={(e) => setPlatform(e.target.value)}
      >
        <option>Twitter</option>
        <option>Facebook</option>
        <option>Instagram</option>
        <option>LinkedIn</option>
      </select>

      <label>Title</label>

      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label>Post Content</label>

      <textarea
        rows="8"
        placeholder="Write your post..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      <p>
        Characters: {characterCount}/{limit}
      </p>

      {remaining >= 0 ? (
        <p className="success">
          Remaining Characters: {remaining}
        </p>
      ) : (
        <p className="error">
          Character limit exceeded by {-remaining}
        </p>
      )}

      <button disabled={remaining < 0}>
        Publish
      </button>
    </div>
  );
}

export default PostComposer;
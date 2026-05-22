import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    if (!username.trim()) {
      setError("Please enter a GitHub username");
      setProfile(null);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!response.ok) {
        throw new Error("GitHub user not found");
      }

      const data = await response.json();

      setProfile(data);
    } catch (err) {
      setError(err.message);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
        maxWidth: "700px",
        margin: "auto",
      }}
    >
      <h1>GitHub Profile Analyzer</h1>

      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{
          padding: "10px",
          width: "70%",
          marginRight: "10px",
        }}
      />

      <button
        onClick={fetchProfile}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      {loading && <p>Loading profile...</p>}

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      {profile && (
        <div
          style={{
            marginTop: "30px",
            border: "1px solid #ccc",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <img
            src={profile.avatar_url}
            alt="avatar"
            width="120"
            style={{ borderRadius: "50%" }}
          />

          <h2>{profile.name}</h2>

          <p>@{profile.login}</p>

          <p>{profile.bio}</p>

          <p>
            Followers: {profile.followers}
          </p>

          <p>
            Following: {profile.following}
          </p>

          <p>
            Public Repositories: {profile.public_repos}
          </p>

          <a
            href={profile.html_url}
            target="_blank"
          >
            View GitHub Profile
          </a>
        </div>
      )}
    </div>
  );
}

export default App;
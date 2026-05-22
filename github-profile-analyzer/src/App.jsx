import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    if (!username.trim()) {
      setError("Please enter a GitHub username");
      setProfile(null);
      setRepos([]);
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Fetch profile
      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!response.ok) {
        throw new Error("GitHub user not found");
      }

      const data = await response.json();

      // Fetch repositories
      const repoResponse = await fetch(
        `https://api.github.com/users/${username}/repos`
      );

      if (!repoResponse.ok) {
        throw new Error("Failed to fetch repositories");
      }

      const repoData = await repoResponse.json();

      setProfile(data);
      setRepos(repoData);
    } catch (err) {
      setError(err.message);
      setProfile(null);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  // Find most starred repository
  const mostStarredRepo =
    repos.length > 0
      ? repos.reduce((prev, current) =>
          prev.stargazers_count > current.stargazers_count
            ? prev
            : current
        )
      : null;

  // Calculate top language
  const languageCount = {};

  repos.forEach((repo) => {
    if (repo.language) {
      languageCount[repo.language] =
        (languageCount[repo.language] || 0) + 1;
    }
  });

  const topLanguage =
    Object.keys(languageCount).length > 0
      ? Object.keys(languageCount).reduce((a, b) =>
          languageCount[a] > languageCount[b] ? a : b
        )
      : "No language data";

  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: "40px",
        maxWidth: "800px",
        margin: "auto",
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        GitHub Profile Analyzer
      </h1>

      {/* Search Section */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            flex: 1,
            padding: "12px",
            fontSize: "16px",
          }}
        />

        <button
          onClick={fetchProfile}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && <p>Loading profile...</p>}

      {/* Error */}
      {error && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          {error}
        </p>
      )}

      {/* Profile Section */}
      {profile && (
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <img
              src={profile.avatar_url}
              alt="avatar"
              width="140"
              style={{
                borderRadius: "50%",
                marginBottom: "10px",
              }}
            />

            <h2>{profile.name}</h2>

            <p>@{profile.login}</p>

            <p>{profile.bio}</p>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              marginTop: "20px",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            <div>
              <strong>Followers</strong>
              <p>{profile.followers}</p>
            </div>

            <div>
              <strong>Following</strong>
              <p>{profile.following}</p>
            </div>

            <div>
              <strong>Public Repos</strong>
              <p>{profile.public_repos}</p>
            </div>

            <div>
              <strong>Top Language</strong>
              <p>{topLanguage}</p>
            </div>
          </div>

          {/* Most Starred Repo */}
          {mostStarredRepo && (
            <div style={{ marginTop: "30px" }}>
              <h3>Most Starred Repository</h3>

              <p>
                <strong>{mostStarredRepo.name}</strong> ⭐{" "}
                {mostStarredRepo.stargazers_count}
              </p>
            </div>
          )}

          {/* Repository List */}
          <div style={{ marginTop: "30px" }}>
            <h3>Top Repositories</h3>

            <ul>
              {repos.slice(0, 5).map((repo) => (
                <li key={repo.id} style={{ marginBottom: "10px" }}>
                  <strong>{repo.name}</strong>

                  <div>
                    ⭐ {repo.stargazers_count}
                  </div>

                  <div>
                    Language: {repo.language || "Not specified"}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* GitHub Link */}
          <div style={{ marginTop: "20px" }}>
            <a
              href={profile.html_url}
              target="_blank"
              rel="noreferrer"
            >
              View Full GitHub Profile
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
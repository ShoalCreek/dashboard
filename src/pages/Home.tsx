import { Link } from "react-router-dom";
import { topics } from "../data/topics";
import { useAuth } from "../context/AuthContext";
import TopicCard from "../components/TopicCard";
import { useInstallPrompt } from "../hooks/useInstallPrompt";

export default function Home() {
  const { email, logout } = useAuth();
  const { canInstall, promptInstall } = useInstallPrompt();

  return (
    <div className="page">
      <header className="app-header">
        <div>
          <h1>Leadership Dashboard</h1>
          <p className="app-header-subtitle">Signed in as {email}</p>
        </div>
        <div className="app-header-actions">
          {canInstall && (
            <button type="button" className="btn btn-secondary" onClick={promptInstall}>
              Install app
            </button>
          )}
          <button type="button" className="btn btn-ghost" onClick={logout}>
            Sign out
          </button>
        </div>
      </header>

      <main className="card-grid">
        {topics.map((topic) => (
          <TopicCard key={topic.id} topic={topic} />
        ))}

        <Link to="/links" className="topic-card accent-slate">
          <div className="topic-card-header">
            <span className="topic-card-icon" aria-hidden="true">
              🔗
            </span>
          </div>
          <h3>Links</h3>
          <p>Saved resources and reference links</p>
        </Link>
      </main>
    </div>
  );
}

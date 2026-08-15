import { Link } from "react-router-dom";
import type { Topic } from "../data/topics";
import { useAppState } from "../context/AppStateContext";

export default function TopicCard({ topic }: { topic: Topic }) {
  const { state, toggleFavorite, progressFor } = useAppState();
  const isFavorite = state.favorites.includes(topic.id);
  const progress = progressFor(topic.id, topic.prompts.length);

  return (
    <Link to={`/topic/${topic.id}`} className={`topic-card accent-${topic.accent}`}>
      <div className="topic-card-header">
        <span className="topic-card-icon" aria-hidden="true">
          {topic.icon}
        </span>
        <button
          type="button"
          className={`favorite-btn ${isFavorite ? "is-favorite" : ""}`}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(topic.id);
          }}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>
      <h3>{topic.title}</h3>
      <p>{topic.tagline}</p>
      {progress > 0 && (
        <div className="topic-progress" aria-label={`${progress}% complete`}>
          <div className="topic-progress-track">
            <div className="topic-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span>{progress}%</span>
        </div>
      )}
    </Link>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { topics } from "../data/topics";
import { useAppState } from "../context/AppStateContext";

export default function TopicDetail() {
  const { topicId } = useParams<{ topicId: string }>();
  const topic = topics.find((t) => t.id === topicId);
  const { state, setNote, toggleCheck, toggleFavorite, progressFor } = useAppState();

  const [draft, setDraft] = useState(() => (topic ? state.notes[topic.id] ?? "" : ""));
  const saveTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [savedPulse, setSavedPulse] = useState(false);

  useEffect(() => {
    if (!topic) return;
    setDraft(state.notes[topic.id] ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic?.id]);

  if (!topic) {
    return <Navigate to="/" replace />;
  }

  const checked = state.checked[topic.id] ?? {};
  const progress = progressFor(topic.id, topic.prompts.length);
  const isFavorite = state.favorites.includes(topic.id);

  function handleDraftChange(value: string) {
    setDraft(value);
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(() => {
      setNote(topic!.id, value);
      setSavedPulse(true);
      setTimeout(() => setSavedPulse(false), 1200);
    }, 500);
  }

  return (
    <div className="page">
      <header className="detail-header">
        <Link to="/" className="btn btn-ghost btn-back">
          ← Back
        </Link>
        <button
          type="button"
          className={`favorite-btn ${isFavorite ? "is-favorite" : ""}`}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
          onClick={() => toggleFavorite(topic.id)}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </header>

      <main className={`detail-body accent-${topic.accent}`}>
        <div className="detail-title-row">
          <span className="detail-icon" aria-hidden="true">
            {topic.icon}
          </span>
          <div>
            <h1>{topic.title}</h1>
            <p className="detail-tagline">{topic.tagline}</p>
          </div>
        </div>

        <p className="detail-description">{topic.description}</p>

        <section>
          <div className="section-heading">
            <h2>Prompts &amp; exercises</h2>
            <span className="progress-label">{progress}% complete</span>
          </div>
          <ul className="prompt-list">
            {topic.prompts.map((prompt, i) => (
              <li key={i}>
                <label className="prompt-item">
                  <input
                    type="checkbox"
                    checked={Boolean(checked[i])}
                    onChange={() => toggleCheck(topic.id, i)}
                  />
                  <span className={checked[i] ? "prompt-text is-done" : "prompt-text"}>
                    {prompt}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <div className="section-heading">
            <h2>Notes</h2>
            {savedPulse && <span className="saved-indicator">Saved</span>}
          </div>
          <textarea
            className="notes-area"
            placeholder="Jot down thoughts, reminders, or how this applies to your team..."
            value={draft}
            onChange={(e) => handleDraftChange(e.target.value)}
            rows={6}
          />
        </section>
      </main>
    </div>
  );
}

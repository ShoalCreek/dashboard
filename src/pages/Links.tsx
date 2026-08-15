import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useAppState } from "../context/AppStateContext";

export default function Links() {
  const { state, addLink, removeLink } = useAppState();
  const [label, setLabel] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  function normalizeUrl(value: string) {
    const trimmed = value.trim();
    if (!trimmed) return "";
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedLabel = label.trim();
    const normalizedUrl = normalizeUrl(url);
    if (!trimmedLabel || !normalizedUrl) {
      setError("Add both a label and a URL.");
      return;
    }
    try {
      new URL(normalizedUrl);
    } catch {
      setError("That URL doesn't look valid.");
      return;
    }
    setError(null);
    addLink({ label: trimmedLabel, url: normalizedUrl });
    setLabel("");
    setUrl("");
  }

  return (
    <div className="page">
      <header className="detail-header">
        <Link to="/" className="btn btn-ghost btn-back">
          ← Back
        </Link>
      </header>

      <main className="detail-body accent-slate">
        <div className="detail-title-row">
          <span className="detail-icon" aria-hidden="true">
            🔗
          </span>
          <div>
            <h1>Links</h1>
            <p className="detail-tagline">Saved resources and reference links</p>
          </div>
        </div>

        <ul className="link-list">
          {state.links.map((link) => (
            <li key={link.id} className="link-item">
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
              <button
                type="button"
                className="btn btn-ghost btn-small"
                aria-label={`Remove ${link.label}`}
                onClick={() => removeLink(link.id)}
              >
                Remove
              </button>
            </li>
          ))}
          {state.links.length === 0 && (
            <p className="empty-state">No links saved yet — add one below.</p>
          )}
        </ul>

        <section>
          <h2>Add a link</h2>
          <form onSubmit={handleSubmit} className="link-form" noValidate>
            <input
              type="text"
              placeholder="Label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
            <input
              type="text"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn btn-primary">
              Add link
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

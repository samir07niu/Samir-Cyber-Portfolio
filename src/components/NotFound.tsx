import { FiArrowLeft, FiSearch, FiShield } from "react-icons/fi";
import "./styles/NotFound.css";

interface NotFoundProps {
  requestedPath: string;
  onReturnHome: () => void;
  onOpenSearch: () => void;
}

const NotFound = ({
  requestedPath,
  onReturnHome,
  onOpenSearch,
}: NotFoundProps) => {
  return (
    <section className="not-found-stage">
      <div className="container not-found-inner">
        <div className="not-found-card">
          <div className="not-found-badge">
            <FiShield />
            <span>HTTP 404 // TARGET ROUTE NOT FOUND</span>
          </div>

          <h1>Route Not Found</h1>

          <p className="not-found-path">
            Requested path: <code>{requestedPath}</code>
          </p>

          <p className="not-found-desc">
            The requested endpoint does not exist on this portfolio. Return to
            the main dossier or use Quick Search to jump directly to a
            certificate, project, or field engagement.
          </p>

          <div className="not-found-actions">
            <button
              type="button"
              className="btn btn--crimson"
              onClick={onReturnHome}
            >
              <FiArrowLeft />
              <span>Return to Portfolio</span>
            </button>

            <button
              type="button"
              className="btn btn--dark-outline"
              onClick={onOpenSearch}
            >
              <FiSearch />
              <span>Quick Search (Ctrl + K)</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFound;

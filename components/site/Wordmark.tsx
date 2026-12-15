import { FoxHead } from "./art";

/** Fox head plus name. The enclosing home link supplies the accessible name. */
export default function Wordmark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={`wordmark${inverse ? " wordmark--inverse" : ""}`} aria-hidden="true">
      <FoxHead />
      <span>
        Echelon<span className="wordmark__fox">Fox</span>
      </span>
    </span>
  );
}

import styles from "./Footer.module.css";
import { Book, Cube, EuFlag, GitHub, ShieldCheck, ShieldKey } from "./Icons";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.identity}>
            <div className={styles.brand}>
              <span className={styles.brandMark}>
                <ShieldKey size={24} />
              </span>
              <span className={styles.brandText}>
                Ferro<span className={styles.brandAccent}>Crypt</span>
              </span>
            </div>
            <p className={styles.tagline}>
              File and folder encryption in pure Rust.
            </p>
          </div>

          <nav className={styles.links} aria-label="Project links">
            <a
              href="https://github.com/alexylon/ferrocrypt"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHub width={16} height={16} />
              GitHub
            </a>
            <a
              href="https://crates.io/crates/ferrocrypt"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Cube width={16} height={16} />
              crates.io
            </a>
            <a
              href="https://docs.rs/ferrocrypt"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Book width={16} height={16} />
              docs.rs
            </a>
            <a
              href="https://github.com/alexylon/ferrocrypt/blob/main/SECURITY.md"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ShieldCheck width={16} height={16} />
              Security
            </a>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p className={styles.legal}>
            © {__BUILD_YEAR__}{" "}
            <a
              href="https://github.com/alexylon"
              target="_blank"
              rel="noopener noreferrer"
            >
              Alexander Alexandrov
            </a>{" "}
            · GPL-3.0-only
          </p>
          <p className={styles.madeIn}>
            <EuFlag height={22} />
            Made in EU
          </p>
        </div>
      </div>
    </footer>
  );
}

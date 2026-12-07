import styles from "./Footer.module.css";
import { Book, Cube, EuFlag, Gear, GitHub, ShieldCheck } from "./Icons";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <img
              className={styles.brandMark}
              src="/images/app_icon.png"
              alt=""
              width="60"
              height="60"
              loading="lazy"
            />
            <div className={styles.identity}>
              <span className={styles.brandText}>
                Ferro<span className={styles.brandAccent}>Crypt</span>
              </span>
              <p className={styles.tagline}>
                File and folder encryption in pure Rust.
              </p>
            </div>
          </div>

          <nav className={styles.links} aria-label="Project links">
            <a
              href="https://github.com/alexylon/ferrocrypt"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHub width={20} height={20} />
              GitHub
            </a>
            <a
              href="https://crates.io/crates/ferrocrypt"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Cube width={20} height={20} />
              crates.io
            </a>
            <a
              href="https://docs.rs/ferrocrypt"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Book width={20} height={20} />
              docs.rs
            </a>
            <a
              href="https://github.com/alexylon/ferrocrypt/blob/main/SECURITY.md"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ShieldCheck width={20} height={20} />
              Security
            </a>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p className={styles.family}>
            <Gear width={22} height={22} />
            <span>
              One of the{" "}
              <a
                href="https://gearlets.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Gearlets
              </a>{" "}
              apps
            </span>
          </p>
          <p className={styles.legal}>
            © {__BUILD_YEAR__}{" "}
            <a
              href="https://alexo.io/"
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

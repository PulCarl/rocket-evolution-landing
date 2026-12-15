import Reveal from "./Reveal.jsx";
import styles from "./CtaBlock.module.css";

// Dernier écran : même langage que l'accueil (grandes courbes orange→rouge de
// la charte) mais sur fond noir, pour enchaîner directement avec le pied de page
// au lieu d'une boîte orange posée sur un fond sombre.
export default function CtaBlock() {
  return (
    <section data-bg="dark" className={styles.section}>
      <svg
        className={styles.arcs}
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMaxYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="ctaArcMain" gradientUnits="userSpaceOnUse" x1="1100" y1="0" x2="1500" y2="700">
            <stop offset="0" stopColor="#fe980c" />
            <stop offset="0.55" stopColor="#f4791c" />
            <stop offset="1" stopColor="#d8224e" />
          </linearGradient>
          <linearGradient id="ctaArcThin" gradientUnits="userSpaceOnUse" x1="900" y1="0" x2="1300" y2="700">
            <stop offset="0" stopColor="#fe980c" />
            <stop offset="1" stopColor="#d8224e" />
          </linearGradient>
        </defs>
        <circle cx="1620" cy="330" r="640" fill="none" stroke="url(#ctaArcThin)" strokeWidth="26" opacity="0.55" />
        <circle cx="1620" cy="330" r="450" fill="none" stroke="url(#ctaArcMain)" strokeWidth="170" />
      </svg>
      <div className={styles.content}>
        <Reveal as="h2" className={styles.title}>
          Le serveur
          <br />
          est <span className={styles.accent}>ouvert</span>
        </Reveal>
        <Reveal as="p" delay={90} className={styles.paragraph}>
          Reviews de replay et sessions live gratuites, du Bronze au SSL. Suivi personnalisé sur ticket.
        </Reveal>
        <Reveal delay={180} className={styles.buttons}>
          <a href="https://discord.gg/6dbDnF3JCy" className={styles.primaryButton}>
            Rejoindre le Discord →
          </a>
          <a href="https://www.youtube.com/@RocketEvoRL" className={styles.secondaryButton}>
            YouTube
          </a>
        </Reveal>
      </div>
    </section>
  );
}

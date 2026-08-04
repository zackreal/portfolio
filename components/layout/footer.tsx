/**
 * Simple footer with copyright.
 * Server Component — no client interactivity needed.
 */
export default function Footer() {
  return (
    <footer>
      <strong>Zacky Farel Muhammad</strong> — © {new Date().getFullYear()} All
      rights reserved.
    </footer>
  );
}

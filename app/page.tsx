export default function Home() {
  return (
    <main style={{ maxWidth: 640, margin: "4rem auto", fontFamily: "sans-serif" }}>
      <h1>Beispiel-Shop</h1>
      <p>
        Ein kleiner Demo-Shop: Bestellungen werden über Stripe abgewickelt,
        E-Mails über Postmark versendet, Daten in einer selbst gehosteten
        PostgreSQL-Datenbank gespeichert.
      </p>
      <ul>
        <li>POST /api/checkout — Zahlung (Stripe)</li>
        <li>POST /api/newsletter — Newsletter-Anmeldung (Postmark)</li>
        <li>POST /api/contact — Kontaktformular (Postmark + Postgres)</li>
      </ul>
    </main>
  );
}

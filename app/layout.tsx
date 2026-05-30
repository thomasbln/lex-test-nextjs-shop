export const metadata = {
  title: "Beispiel-Shop",
  description: "Test shop for Lex-Orchestra — Stripe, Postmark, self-hosted Postgres.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}

export const metadata = {
  title: "Power Recomp Protocol — 16 Week Strength Program",
  description: "4-Day Upper/Lower Modified Conjugate Strength Program",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: "#0a0a0a" }}>
        {children}
      </body>
    </html>
  );
}

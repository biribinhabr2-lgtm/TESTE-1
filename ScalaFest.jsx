export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>ScalaFest</title>
      </head>
      <body style={{ margin: 0, background: "#0a0e1a" }}>{children}</body>
    </html>
  );
}

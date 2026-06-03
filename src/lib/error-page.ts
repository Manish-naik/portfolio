// Minimal, premium fallback HTML error page rendered when a catastrophic SSR exception occurs
export function renderErrorPage(): string {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Server Error — Manish Naik</title>
        <style>
          body {
            font-family: system-ui, -apple-system, sans-serif;
            background: oklch(0.22 0.18 270);
            color: oklch(0.97 0.01 230);
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            margin: 0;
            padding: 1.5rem;
            box-sizing: border-box;
          }
          .card {
            max-width: 28rem;
            width: 100%;
            text-align: center;
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            padding: 2.5rem;
            border-radius: 1.5rem;
            box-shadow: 0 20px 50px rgba(0,0,0,0.3);
          }
          h1 {
            font-size: 3.5rem;
            margin: 0 0 1rem;
            background: linear-gradient(to right, oklch(0.82 0.16 215), #38bdf8);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          p {
            color: oklch(0.78 0.04 230);
            font-size: 1.1rem;
            line-height: 1.6;
            margin: 0 0 2rem;
          }
          a {
            display: inline-block;
            background: oklch(0.82 0.16 215);
            color: oklch(0.18 0.1 260);
            text-decoration: none;
            padding: 0.8rem 1.8rem;
            border-radius: 9999px;
            font-weight: 700;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            font-size: 0.85rem;
            transition: all 0.2s ease;
          }
          a:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(56, 189, 248, 0.3);
          }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>500</h1>
          <p>A server-side rendering exception occurred. Please refresh the browser or return home.</p>
          <a href="/">Go Home</a>
        </div>
      </body>
    </html>
  `;
}

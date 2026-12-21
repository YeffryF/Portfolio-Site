import Shell from "./shell";
import "@fontsource-variable/inter/index.css";
import "@fontsource/caveat/latin-600.css";
import "./globals.css";

export const metadata = {
  title: "Yeffry — Software Engineer",
  description: "Yeffry’s software engineering portfolio and college journey.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}

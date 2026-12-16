import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter/wght.css";
import { Footer, Header } from "../components/chrome";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Imperium", template: "%s | Imperium" },
  applicationName: "Imperium",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

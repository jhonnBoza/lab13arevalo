import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Provider from "@/components/SessionProvider";
import NavbarUser from "@/components/NavbarUser";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next Auth App",
  description: "My Next Auth App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Provider>
          <nav style={{
            width: "100%",
            background: "var(--nb-accent)",
            borderBottom: "var(--nb-border)",
            boxShadow: "0 4px 0 var(--nb-black)",
          }}>
            <div style={{
              maxWidth: "1100px",
              margin: "0 auto",
              padding: "0 24px",
              height: "56px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}>
              <Link href="/" style={{
                fontSize: "20px",
                fontWeight: "900",
                color: "var(--nb-black)",
                textDecoration: "none",
                letterSpacing: "-0.5px",
              }}>
                MyAuthApp
              </Link>

              <ul style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}>
                <li>
                  <Link href="/dashboard" style={{
                    fontWeight: "700",
                    color: "var(--nb-black)",
                    textDecoration: "none",
                    padding: "6px 14px",
                    border: "var(--nb-border)",
                    background: "var(--nb-white)",
                    boxShadow: "var(--nb-shadow-sm)",
                    display: "inline-block",
                  }}>
                    Dashboard
                  </Link>
                </li>
                <NavbarUser />
              </ul>
            </div>
          </nav>

          <main>{children}</main>
        </Provider>
      </body>
    </html>
  );
}

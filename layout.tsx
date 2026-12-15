import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "My AI Resume Assistant",
  description: "A public AI-powered resume assistant built with Gemini."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

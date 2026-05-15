import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prompt Conflict Detector – Find Contradictions in AI Prompts",
  description: "Scan your AI prompt templates for conflicting instructions that cause inconsistent outputs. Built for AI product teams and prompt engineers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3ea49ef4-b009-49db-9044-3f8c4d32fbf2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

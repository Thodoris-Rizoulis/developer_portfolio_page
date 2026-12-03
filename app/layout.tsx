import type { Metadata } from "next";
import "./globals.css";

const description =
  "Freelance AI integration and automation engineer. I build LLM apps, RAG chatbots, AI agents, data-extraction automations and dashboards with OpenAI, Claude, Next.js and Node.js.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rizoulis.com"),
  title: "Theodoros Rizoulis | AI Integration & Automation Engineer",
  description,
  openGraph: {
    title: "Theodoros Rizoulis | AI Integration & Automation Engineer",
    description,
    url: "https://rizoulis.com",
    siteName: "Theodoros Rizoulis",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Theodoros Rizoulis | AI Integration & Automation Engineer",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

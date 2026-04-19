import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Toaster } from "sonner";

export const metadata = {
  title: "TwinMind | AI Meeting Copilot",
  description: "Advanced real-time AI meeting assistant powered by Groq",
};

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>
        <AppProvider>
          {children}
          <Toaster position="top-right" theme="dark" />
        </AppProvider>
      </body>
    </html>
  );
}

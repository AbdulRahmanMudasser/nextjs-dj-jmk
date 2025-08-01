import "./globals.css";

import { Navbar } from "./components/Navbar";
import Footer from "./components/Footer";
import TopBar from "./components/Topbar";


export const metadata = {
  title: "Jamia Muhamdia Karimia (JMK)",
  description: "Islamic Syllabus & Degree Institute",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <TopBar />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

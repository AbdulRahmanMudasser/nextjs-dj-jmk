import "./globals.css";

import Navbar from "./components/layouts/Navbar";
import Footer from "./components/layouts/Footer";

export const metadata = {
  title: "Jamia Muhamdia Karimia (JMK)",
  description: "Islamic Syllabus & Degree Institute",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

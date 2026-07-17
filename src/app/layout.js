import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import fs from 'fs';
import path from 'path';

export const metadata = {
  title: 'Helpful Dialysis Centre | Free Dialysis Sewa',
  description: 'Providing free dialysis sessions to kidney patients in need. Donate today to save lives.',
};

function getContent() {
  const filePath = path.join(process.cwd(), 'content.json');
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

export default function RootLayout({ children }) {
  const { navbar } = getContent();
  return (
    <html lang="en">
      <body>
        <Navbar navbarData={navbar} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

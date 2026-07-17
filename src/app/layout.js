import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Helpful Dialysis Centre | Free Dialysis Sewa',
  description: 'Providing free dialysis sessions to kidney patients in need. Donate today to save lives.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

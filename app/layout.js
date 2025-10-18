// app/layout.js
import './globals.css';
import Providers from './components/Providers';
import Link from 'next/link';

export const metadata = {
  title: 'Beauty Salon',
  description: 'Relax, refresh, and rejuvenate.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <header>
            <nav className="navbar">
              <div className="logo">Beauty Salon</div>
              <ul className="nav-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/review">Reviews</Link></li>
              <li><Link href="/cart">Cart</Link></li>
              </ul>
            </nav>
          </header>

          <main className="container">{children}</main>

          <footer className="footer">
            © {new Date().getFullYear()} Beauty Salon. All rights reserved.
          </footer>
        </Providers>
      </body>
    </html>
  );
}

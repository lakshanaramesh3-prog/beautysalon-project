import Link from 'next/link';

const Header = () => (
  <header className="bg-pink-600 text-white p-4">
    <div className="container mx-auto flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold">
        Glamour Salon
      </Link>
      <nav>
        <ul className="flex gap-4">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </nav>
    </div>
  </header>
);

export default Header;

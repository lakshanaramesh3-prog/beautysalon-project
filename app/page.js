import Services from './components/Services';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div>
      <section className="hero-section">
        
        <div className="hero-text">
          <h1 className="text-4xl font-bold mb-4">Welcome to Glamour Salon</h1>
          <p className="text-lg">Your one-stop destination for beauty and relaxation.</p>
        </div>
      </section>
      <Services />
    </div>
  );
}

import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative bg-[var(--golden-yellow)] text-maroon h-[500px] flex items-center justify-center">
      <Image
        src="/placeholder-monastery.jpg" // Placeholder image path
        alt="Buddhist Monastery"
        fill
        style={{ objectFit: 'cover' }}
        className="opacity-50"
      />
      <div className="relative z-10 text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to Our Monastery School</h1>
        <p className="text-xl">Cultivating wisdom and compassion for a brighter future.</p>
      </div>
    </section>
  );
};

export default Hero;

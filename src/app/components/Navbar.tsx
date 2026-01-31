import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-[var(--maroon)] p-4 text-golden-yellow">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          Buddhist Monastery School
        </Link>
        <ul className="flex space-x-4">
          <li>
            <Link href="/" className="hover:text-white">
              Home
            </Link>
          </li>
          <li>
            <Link href="/activities" className="hover:text-white">
              Activities
            </Link>
          </li>
          <li>
            <Link href="/students" className="hover:text-white">
              Students
            </Link>
          </li>
          <li>
            <Link href="/exams" className="hover:text-white">
              Exams
            </Link>
          </li>
          <li>
            <Link href="/donors" className="hover:text-white">
              Donors
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

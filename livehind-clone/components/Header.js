// components/Header.js
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white border-b-4 border-red-600 shadow-md sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        {/* Logo/Title */}
        <Link href="/" className="text-3xl font-black text-red-600 tracking-wider">
          LH *Clone*
          {/* In a real project: <Image src="/logo.png" alt="LiveHindustan" width={180} height={40} /> */}
        </Link>
        
        {/* Responsive Navigation (Hidden on mobile) */}
        <nav className="hidden md:block">
          <ul className="flex space-x-6">
            <li className="text-gray-800 hover:text-red-600 font-semibold cursor-pointer">National</li>
            <li className="text-gray-800 hover:text-red-600 font-semibold cursor-pointer">Sports</li>
            <li className="text-gray-800 hover:text-red-600 font-semibold cursor-pointer">Economy</li>
            <li className="text-gray-800 hover:text-red-600 font-semibold cursor-pointer">Entertainment</li>
          </ul>
        </nav>

        {/* Mobile Menu Icon (Hamburger) - visible on mobile */}
        <button className="md:hidden text-gray-800 text-2xl">☰</button>
      </div>
    </header>
  );
}
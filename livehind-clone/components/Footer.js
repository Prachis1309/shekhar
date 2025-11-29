export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="container mx-auto px-4">
        
        {/* Logo / Title */}
        <h2 className="text-2xl font-bold text-red-500">
          LH *Clone*
        </h2>

        {/* Links */}
        <div className="mt-4 flex flex-wrap gap-6 text-sm">
          <a href="#" className="hover:text-white transition">About Us</a>
          <a href="#" className="hover:text-white transition">Contact</a>
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms & Conditions</a>
        </div>

        {/* Bottom Text */}
        <p className="text-xs text-gray-500 mt-6">
          © {new Date().getFullYear()} LiveHindustan Clone. Built for learning purposes only.
        </p>

      </div>
    </footer>
  );
}

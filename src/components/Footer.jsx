import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/10">

      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-2xl font-bold text-red-500 mb-4">
          Movie Explorer
        </h2>

        <p className="text-gray-400 mb-6">
          UTS Pemrograman Web — React Movie Explorer Project
        </p>

        <div className="flex justify-center gap-6 text-2xl">

          <FaGithub className="hover:text-red-500 transition-all cursor-pointer" />

          <FaInstagram className="hover:text-red-500 transition-all cursor-pointer" />

          <FaLinkedin className="hover:text-red-500 transition-all cursor-pointer" />

        </div>

        <p className="text-gray-500 mt-8">
          © 2026 Movie Explorer. All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
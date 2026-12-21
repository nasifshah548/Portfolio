import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-red-200/30 bg-linear-to-br from-red-400 to-white dark:bg-linear-to-br dark:from-red-950 dark:to-black pt-8 pb-28">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-6">
        {/* Branding */}
        <div className="text-center sm:text-left">
          <h3 className="text-xl text-red-500 font-bold dark:text-red-400">
            NASIF
          </h3>

          <p className="text-xs text-gray-700 dark:text-gray-400">
            Frontend Developer
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/nasifshah548"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GitHub profile"
            className="text-gray-700 dark:text-gray-300 hover:text-red-500 transition-colors"
          >
            <FaGithub size={21} />
          </a>

          <a
            href="https://www.linkedin.com/in/nasif-ali-shah/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit LinkedIn profile"
            className="text-gray-700 dark:text-gray-300 hover:text-cyan-500 transition-colors"
          >
            <FaLinkedin size={21} />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-700 dark:text-gray-400 flex items-center gap-1.5">
          © {currentYear} Made with
          <FaHeart className="text-red-500 shrink-0" />
          by
          <span className="font-semibold text-red-500 dark:text-red-400">
            Nasif Shah
          </span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;

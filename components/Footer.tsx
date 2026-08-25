import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaTwitter,
} from "react-icons/fa";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "Portfolio websites",
  "Business landing pages",
  "Full-stack web apps",
  "Project improvement",
];

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-[#050816] border-t border-cyan-500/20 text-slate-950 dark:text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
          <div>
            <h2 className="text-3xl font-extrabold">
              Victor{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Ozoike
              </span>
            </h2>

            <p className="text-slate-600 dark:text-gray-400 mt-4 leading-8 max-w-md">
              Full stack developer creating responsive websites, clean user
              interfaces, useful web applications, and clean digital products for
              modern brands and personal projects.
            </p>

            <div className="flex flex-wrap gap-3 mt-7">
              <a
                href="https://github.com/ozoikevictor"
                target="_blank"
                rel="noreferrer"
                aria-label="Victor GitHub"
                className="w-11 h-11 rounded-full bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 flex items-center justify-center hover:bg-cyan-500 hover:text-black transition"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/victor-ozoike-65394b390/"
                target="_blank"
                rel="noreferrer"
                aria-label="Victor LinkedIn"
                className="w-11 h-11 rounded-full bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 flex items-center justify-center hover:bg-cyan-500 hover:text-black transition"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Victor Twitter"
                className="w-11 h-11 rounded-full bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 flex items-center justify-center hover:bg-cyan-500 hover:text-black transition"
              >
                <FaTwitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-5">Quick Links</h3>
            <div className="grid gap-3">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-slate-600 dark:text-gray-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-5">Services</h3>
            <div className="grid gap-3">
              {services.map((service) => (
                <p key={service} className="text-slate-600 dark:text-gray-400">
                  {service}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-5">Contact</h3>
            <div className="space-y-4 text-slate-600 dark:text-gray-400">
              <a
                href="mailto:ozoikevictor@gmail.com"
                className="flex items-center gap-3 hover:text-cyan-500 dark:hover:text-cyan-400 transition"
              >
                <FaEnvelope className="text-cyan-500 dark:text-cyan-400" />
                <span className="break-all">ozoikevictor@gmail.com</span>
              </a>

              <a
                href="tel:+2347057586651"
                className="flex items-center gap-3 hover:text-cyan-500 dark:hover:text-cyan-400 transition"
              >
                <FaPhone className="text-cyan-500 dark:text-cyan-400" />
                <span>+234 705 758 6651</span>
              </a>

              <p className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-cyan-500 dark:text-cyan-400" />
                <span>Nigeria</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-gray-800 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 dark:text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} Victor Ozoike. All rights reserved.
          </p>

          <p className="text-slate-500 dark:text-gray-500 text-center">
            Built with Next.js, Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}

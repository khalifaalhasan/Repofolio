import Link from "next/link";
import { GitBranch } from "lucide-react";

const links = {
  Product: [
    { label: "Features", href: "/#features" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Themes", href: "/themes" },
    { label: "FAQ", href: "/#faq" },
  ],
  Resources: [
    { label: "Documentation", href: "/docs" },
    { label: "Quick Start", href: "/docs#quick-start" },
    { label: "Configuration", href: "/docs#configuration" },
    { label: "GitHub Topics", href: "/docs#github-topics" },
  ],
  Community: [
    { label: "GitHub", href: "https://github.com" },
    { label: "NPM", href: "https://npmjs.com" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.06)] bg-[#0E0E10] py-14">
      <div className="px-4 sm:px-8 lg:px-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 w-fit">
              <div className="w-6 h-6 rounded-md bg-white flex items-center justify-center">
                <GitBranch className="w-3 h-3 text-black" />
              </div>
              <span className="font-semibold text-white text-sm">Repofolio</span>
            </Link>
            <p className="text-xs text-[#55555F] leading-relaxed max-w-[200px]">
              Zero-DB GitHub portfolio generator.
            </p>
          </div>

          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h3 className="text-xs font-semibold text-[#55555F] uppercase tracking-widest mb-4">
                {section}
              </h3>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#8B8B9A] hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[rgba(255,255,255,0.06)] pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#55555F]">
            © {new Date().getFullYear()} Repofolio. MIT License.
          </p>
          <p className="text-xs text-[#55555F]">
            Built for developers, by developers.
          </p>
        </div>
      </div>
    </footer>
  );
}

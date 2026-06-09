import Link from "next/link";
import { GitBranch, BookOpen, Settings, Folder, Tag, ChevronRight } from "lucide-react";

const groups = [
  {
    label: "Getting Started",
    items: [
      { label: "Quick Start",           href: "/docs#quick-start",          icon: BookOpen },
      { label: "Configuration",         href: "/docs#configuration",        icon: Settings },
    ],
  },
  {
    label: "Customization",
    items: [
      { label: "Customizing Projects",  href: "/docs#customizing-projects", icon: Folder },
      { label: "GitHub Topics API",     href: "/docs#github-topics",        icon: Tag },
    ],
  },
];

export default function DocsSidebar() {
  return (
    <aside className="w-56 flex-shrink-0 hidden lg:block">
      <div className="sticky top-20 pt-6">
        <Link href="/" className="flex items-center gap-2 mb-8 group">
          <div className="w-6 h-6 rounded-md bg-white flex items-center justify-center">
            <GitBranch className="w-3 h-3 text-black" />
          </div>
          <span className="font-semibold text-white text-sm">Repofolio</span>
        </Link>

        <nav className="space-y-5">
          {groups.map((g) => (
            <div key={g.label}>
              <p className="text-[11px] font-semibold tracking-widest uppercase text-[#55555F] mb-1.5 px-2">
                {g.label}
              </p>
              <ul className="space-y-0.5">
                {g.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="group flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm text-[#8B8B9A] hover:text-white hover:bg-white/[0.05] transition-all"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#55555F] group-hover:text-[#8B8B9A] transition-colors" />
                        {item.label}
                        <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 text-[#55555F] transition-opacity" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-8 pt-6 border-t border-[rgba(255,255,255,0.06)]">
          <Link href="/" className="text-xs text-[#55555F] hover:text-white transition-colors">
            ← Back to home
          </Link>
        </div>
      </div>
    </aside>
  );
}

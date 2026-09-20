import Image from "next/image";
import Link from "next/link";
import { Inbox, LayoutDashboard, Users } from "lucide-react";
import { LogoutButton } from "@/components/admin/logout-button";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/messages", label: "Messages", icon: Inbox },
  { href: "/admin/subscribers", label: "Subscribers", icon: Users },
];

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col bg-mist">
      <header className="sticky top-0 z-40 border-b border-line bg-deep text-white">
        <div className="container-site flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="flex items-center gap-3">
              <Image
                src="/images/logo-white.png"
                alt="SARA Tech"
                width={120}
                height={33}
                className="h-8 w-auto"
              />
              <span className="hidden font-mono text-[0.68rem] tracking-[0.18em] text-white/50 uppercase sm:inline">
                / admin
              </span>
            </Link>
          </div>
          <nav aria-label="Admin" className="flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-[0.85rem] font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
              >
                <link.icon className="size-4" />
                <span className="hidden md:inline">{link.label}</span>
              </Link>
            ))}
            <span className="mx-2 h-5 w-px bg-white/15" aria-hidden />
            <LogoutButton />
          </nav>
        </div>
      </header>
      <main className="container-site flex-1 py-10">{children}</main>
      <footer className="border-t border-line py-4">
        <p className="container-site text-center font-mono text-[0.66rem] tracking-[0.14em] text-peri uppercase">
          SARA Tech admin — authorized personnel only
        </p>
      </footer>
    </div>
  );
}

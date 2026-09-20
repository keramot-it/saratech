"use client";

import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await fetch("/api/admin/logout", { method: "POST" });
        router.push("/admin/login");
        router.refresh();
      }}
      className="rounded-lg px-3 py-1.5 text-[0.85rem] font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
    >
      Sign out
    </button>
  );
}

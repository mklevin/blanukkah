import type { ReactNode } from "react";
import Link from "next/link";
import Navigation from "@/app/components/navigation";
import { isLive } from "./data/isLive";

export default function SiteShell({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="page-container" role="main">
      <header>
        <div className="title">
          <Link href="/" prefetch={false}>The Blue York Rhymes</Link>
        </div>
      </header>
      <Navigation isVotingLive={isLive()} />

      <div className="main-content">
        {children}
      </div>

      <footer>
        <span>
          <a href="https://mattlevin.io">
            © 2026 The Blue York Rhymes Company
          </a>
        </span>
      </footer>
    </main>
  );
}

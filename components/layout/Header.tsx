import Link from "next/link";

export function Header({ right }: { right?: React.ReactNode }) {
  return (
    <header className="flex items-center justify-between border-b border-[var(--color-border)] px-6 py-3.5">
      <Link href="/" className="flex items-center gap-2">
        <span className="h-5 w-5 rounded-md bg-[var(--color-brand)]" />
        <span className="text-[15px] font-medium">TasteGraph</span>
      </Link>
      {right}
    </header>
  );
}

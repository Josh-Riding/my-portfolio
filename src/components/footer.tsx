import { ThemeToggle } from "@/components/theme-toggle";

export default function Footer() {
  return (
    <footer className="mt-auto flex items-center justify-between border-t px-6 py-4">
      <span className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} JoshRiding
      </span>
      <ThemeToggle />
    </footer>
  );
}

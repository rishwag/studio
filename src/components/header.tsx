import { ThemeToggle } from "./theme-toggle";

export default function Header() {
  return (
    <header className="py-6 px-4 text-center relative">
      <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary-foreground/90">
        Namezy
      </h1>
      <p className="text-muted-foreground mt-2">The infinite baby name discovery tool</p>
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
    </header>
  );
}

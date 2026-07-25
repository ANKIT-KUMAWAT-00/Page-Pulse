function Header() {
  return (
    <header className="w-full">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-pulseDot rounded-full bg-brand-mid" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-mid" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            Page Pulse
          </span>
        </div>

        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden text-sm font-medium text-ink-muted transition-colors hover:text-brand-start sm:block"
        >
          Digital Heroes
        </a>
      </div>
    </header>
  );
}

export default Header;

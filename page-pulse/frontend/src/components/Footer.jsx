function Footer() {
  return (
    <footer className="mt-auto w-full py-10">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="text-xs text-ink-soft">
          Built for{' '}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink-muted underline decoration-brand-start/30 underline-offset-4 transition-colors hover:text-brand-start"
          >
            Digital Heroes Training Task
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;

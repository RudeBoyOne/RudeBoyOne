export function Footer() {
  return (
    <footer className="flex items-center justify-center w-full h-[168px]">
      <p className="text-paragraph-2 font-bold text-foreground font-body">
        feito por{' '}
        <a
          href="https://github.com/RudeBoyOne"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline rounded-sm focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
        >
          lucasfncode
        </a>
      </p>
    </footer>
  );
}

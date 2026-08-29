export function Footer() {
  return (
    <footer className="flex items-center justify-center w-full h-[168px] md:h-[219px]">
      <p className="text-paragraph-2 font-bold text-foreground font-body">
        feito por{' '}
        <a
          href="https://github.com/lucasfncode"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          lucasfncode
        </a>
      </p>
    </footer>
  );
}

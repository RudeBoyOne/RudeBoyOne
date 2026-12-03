export function Footer() {
  return (
    <footer className="flex w-full items-start justify-center px-0 py-[80px]">
      <p className="font-body text-[18px] font-semibold leading-[1.2] text-white">
        feito por{' '}
        <a
          href="https://github.com/RudeBoyOne"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
        >
          lucasfncode
        </a>
      </p>
    </footer>
  );
}

const Navbar = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-20 w-full border-b border-white/5 bg-[#101010]/90 text-white backdrop-blur-xl">
      <nav
        className="mx-auto flex h-24 max-w-[1600px] items-center justify-between px-6 sm:px-12 lg:px-20"
        aria-label="Primary navigation"
      >
        <a href="#home" className="group flex items-center gap-3" aria-label="CBTfy home">
          <span className="text-2xl font-black tracking-[-0.1em]">
            CBTi<span className="text-lime-300"> f y. a i</span>
          </span>
        </a>

        <div className="hidden items-center gap-10 text-[15px] font-medium text-zinc-300 md:flex">
          <a className="transition-colors hover:text-lime-300" href="#home">Home</a>
          <a className="transition-colors hover:text-lime-300" href="#how-it-works">How it works</a>
          <a className="transition-colors hover:text-lime-300" href="#about">About</a>
          <a className="transition-colors hover:text-lime-300" href="#contact">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#login"
            className="hidden rounded-full px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white sm:block"
          >
            Log in
          </a>
          <a
            href="#start"
            className="rounded-full bg-zinc-800 px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-zinc-700"
          >
            Get started
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

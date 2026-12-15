export default function Footer() {
  return (
    <footer className="border-t border-neutral-200/70 mt-10">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-7 flex gap-4 flex-wrap justify-between text-xs text-neutral-600">
        <span>© Li Zheng · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0</a></span>
        <div className="flex gap-5">
          <a href="https://lllzheng.github.io/">Original site</a>
          <a href="https://github.com/lllzheng/blog">Source</a>
          <a href="https://github.com/xyjoey/PRISM">Built with PRISM</a>
        </div>
      </div>
    </footer>
  );
}

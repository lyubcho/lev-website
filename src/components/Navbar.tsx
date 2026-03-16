import { nav } from "../data/siteData";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between py-4">
      <div className="flex items-center gap-2">
        <div className="text-[#F5B841] font-bold text-xl">LEV</div>
        <span className="text-sm text-gray-400">Digital Lev</span>
      </div>

      <nav className="flex gap-6 text-sm text-gray-300">
        {nav.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`}>
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
}
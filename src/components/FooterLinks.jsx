export default function FooterLinks() {
  return (
    <div className="px-2 text-[11px] text-gray-400 font-medium bg-white p-6 rounded-3xl shadow-sm">
      <p className="mb-2">© 2026 Obsidian</p>
      <div className="flex gap-3">
        {["About", "Privacy", "Terms"].map((l) => (
          <a key={l} href="#" className="hover:text-black hover:underline">
            {l}
          </a>
        ))}
      </div>
    </div>
  );
}

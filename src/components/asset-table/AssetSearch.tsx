import SearchIcon from "@/Icons/SearchIcon";

type AssetSearchProps = {
  query: string;
  onQueryChange: (query: string) => void;
};

export function AssetSearch({ query, onQueryChange }: AssetSearchProps) {
  return (
    <div className="relative w-full max-w-xl">
      <span className="pointer-events-none absolute inset-y-0 inset-s-3 flex items-center text-white/50">
        <SearchIcon />
      </span>
      <input
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="جستجو نام نماد، نام شرکت"
        aria-label="جستجو دارایی‌ها بر اساس نماد یا نام شرکت"
        className="w-full rounded-md border-0 bg-slate-600 py-2.5 pe-4 ps-10 text-xs md:text-sm text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-white/20"
      />
    </div>
  );
}

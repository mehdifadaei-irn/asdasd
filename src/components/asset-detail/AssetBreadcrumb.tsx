import Link from "next/link";

type AssetBreadcrumbProps = {
  symbol: string;
};

export function AssetBreadcrumb({ symbol }: AssetBreadcrumbProps) {
  return (
    <nav className="mb-4 text-xs md:text-sm text-blue-600">
      <Link href="/" className="hover:underline">
        لیست دارایی‌ها
      </Link>
      <span className="mx-2 text-gray-400">/</span>
      <span className="text-gray-500">نماد {symbol}</span>
    </nav>
  );
}

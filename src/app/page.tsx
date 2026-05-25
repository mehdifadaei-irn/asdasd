import { AssetTable } from "@/components/AssetTable";
import { fetchTradesPageData } from "@/lib/services/fetch-trades";

export const dynamic = "force-static";
export const revalidate = 86400;

export default async function Page() {
  const pageData = await fetchTradesPageData();
  return <AssetTable {...pageData} />;
}
import { AssetDetail } from "@/components/AssetDetail";
import { fetchAssetDetail } from "@/lib/services/fetch-asset-detail";
import { notFound } from "next/navigation";

export const dynamic = "force-static";
export const revalidate = 86400; 

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AssetPage({ params }: PageProps) {
  const { id } = await params;

  const data = await fetchAssetDetail(id);

  if (!data?.asset) {
    notFound();
  }

  return <AssetDetail {...data} />;
}

import { PROVIDERS } from "@/lib/providers";
import ProviderDetailClient from "./ProviderDetailClient";

export async function generateStaticParams() {
  return PROVIDERS.map((provider) => ({
    slug: provider.slug,
  }));
}

export default async function ProviderDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProviderDetailClient slug={slug} />;
}

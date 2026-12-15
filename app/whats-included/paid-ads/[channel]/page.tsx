import { notFound } from "next/navigation";
import ServicePage from "@/components/site/ServicePage";
import { adChannels } from "@/lib/services";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return adChannels.map((s) => ({ channel: s.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ channel: string }> }) {
  const { channel } = await params;
  const s = adChannels.find((x) => x.slug === channel);
  if (!s) return {};
  return pageMetadata(s.metaTitle, s.metaDescription, `/whats-included/paid-ads/${s.slug}`);
}
export default async function Page({ params }: { params: Promise<{ channel: string }> }) {
  const { channel } = await params;
  const s = adChannels.find((x) => x.slug === channel);
  if (!s) notFound();
  return <ServicePage service={s} />;
}

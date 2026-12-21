import { getProfile, canViewProfile } from "@/content/icp/registry";
import { notFound } from "next/navigation";
import { industryImage } from "@/components/site/icp/industry-image";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Eryze Studio · EN";
export default async function Image({ params }: { params: Promise<{ icp: string }> }) {
  const profile = getProfile((await params).icp);
  if (!profile || !canViewProfile(profile)) notFound();
  return industryImage(profile, "en");
}

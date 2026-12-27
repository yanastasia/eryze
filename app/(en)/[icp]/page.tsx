import { notFound } from "next/navigation";
import { landingSlugs, getProfile, canViewProfile } from "@/content/icp/registry";
import { icpMetadata } from "@/lib/acquisition/metadata";
import { LandingPage } from "@/components/site/icp/landing-page";
// Intake and booking settings come from the deployed runtime.
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ icp: string }> };
export function generateStaticParams() { return landingSlugs().map(icp => ({ icp })); }
export async function generateMetadata({ params }: Props) {
  const { icp } = await params;
  const profile = getProfile(icp);
  if (!profile || !canViewProfile(profile)) return { robots: { index: false, follow: false } };
  return icpMetadata(profile, "en", icp);
}
export default async function IndustryPage({ params }: Props) {
  const { icp } = await params;
  const profile = getProfile(icp);
  if (!profile || !canViewProfile(profile)) notFound();
  return <LandingPage profile={profile} locale="en" slug={icp} />;
}

import { notFound } from "next/navigation";
import { registry, getProfile, canViewProfile } from "@/content/icp/registry";
import { icpMetadata } from "@/lib/acquisition/metadata";
import { LandingPage } from "@/components/site/icp/landing-page";
type Props = { params: Promise<{ icp: string }> };
export function generateStaticParams() { return registry.filter(canViewProfile).map(profile => ({ icp: profile.id })); }
export async function generateMetadata({ params }: Props) {
  const profile = getProfile((await params).icp);
  if (!profile || !canViewProfile(profile)) return { robots: { index: false, follow: false } };
  return icpMetadata(profile, "en");
}
export default async function IndustryPage({ params }: Props) {
  const profile = getProfile((await params).icp);
  if (!profile || !canViewProfile(profile)) notFound();
  return <LandingPage profile={profile} locale="en" />;
}

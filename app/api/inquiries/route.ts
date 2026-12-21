import { handleInquiry } from "@/lib/acquisition/handler";
export const dynamic = "force-dynamic";
export async function POST(request: Request) { return handleInquiry(request); }

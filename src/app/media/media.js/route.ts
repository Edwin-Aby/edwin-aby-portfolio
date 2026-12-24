import { script } from "@/media/assets";

export const dynamic = "force-static";
export const GET = () => new Response(script(), { headers: { "content-type": "text/javascript; charset=utf-8" } });

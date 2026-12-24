import { styles } from "@/media/assets";

export const dynamic = "force-static";
export const GET = () => new Response(styles(), { headers: { "content-type": "text/css; charset=utf-8" } });

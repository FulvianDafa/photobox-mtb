import {getCatalog,reply,handleError} from "@/lib/kilas-server";
export const dynamic="force-dynamic";export async function GET(){try{return reply(await getCatalog())}catch(e){return handleError(e)}}

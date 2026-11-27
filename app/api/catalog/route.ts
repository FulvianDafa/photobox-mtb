import {getCatalog,reply,handleError} from "@/lib/mtb-server";
export const dynamic="force-dynamic";export async function GET(){try{return reply(await getCatalog())}catch(e){return handleError(e)}}

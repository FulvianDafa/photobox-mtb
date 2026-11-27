// Private owner-only Sites preview. Introduce separate application admin roles before public operation.
import {getCatalog,listOrders,saveFrame,savePackage,saveSettings,reply,handleError,fail} from "@/lib/kilas-server";
export const dynamic="force-dynamic";
export async function GET(){try{return reply({...await getCatalog(true),orders:await listOrders()})}catch(e){return handleError(e)}}
export async function POST(req:Request){try{await getCatalog(true);const v=await req.json() as any;if(v.type==="frame")return reply(await saveFrame(v.data));if(v.type==="package")return reply(await savePackage(v.data));if(v.type==="settings")return reply(await saveSettings(v.data));return fail("Aksi admin tidak tersedia.")}catch(e){return handleError(e)}}

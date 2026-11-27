import {bucket,handleError,fail} from "@/lib/kilas-server";
export const dynamic="force-dynamic";
export async function GET(_:Request,{params}:{params:Promise<{id:string}>}){try{const k=(await params).id;if(!/^[a-f0-9-]{36}\.png$/.test(k))fail("Aset tidak ditemukan.",404);const a=await bucket().get("frames/"+k);if(!a)fail("Aset tidak ditemukan.",404);return new Response(a!.body,{headers:{"Content-Type":"image/png","Cache-Control":"private, max-age=86400","X-Content-Type-Options":"nosniff"}})}catch(e){return handleError(e)}}

import {getOrder,orderAction,reply,handleError} from "@/lib/kilas-server";
export const dynamic="force-dynamic";type C={params:Promise<{id:string}>};
export async function GET(_:Request,c:C){try{return reply(await getOrder((await c.params).id))}catch(e){return handleError(e)}}
export async function POST(r:Request,c:C){try{return reply(await orderAction((await c.params).id,await r.json()))}catch(e){return handleError(e)}}

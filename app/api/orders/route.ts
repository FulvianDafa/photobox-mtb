import {createOrder,reply,handleError} from "@/lib/mtb-server";
export const dynamic="force-dynamic";export async function POST(req:Request){try{return reply(await createOrder(await req.json()),201)}catch(e){return handleError(e)}}

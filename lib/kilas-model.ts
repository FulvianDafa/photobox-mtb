export type Rect={id:string;x:number;y:number;w:number;h:number};
export type Layer=Rect&{type:"text"|"sticker";text:string;color:string;size:number};
export type Layout="strip"|"postcard";
export type Pattern="indie"|"cosmic"|"newyear"|"christmas"|"plain";
export type Frame={id:string;name:string;theme:string;description:string;layout:Layout;color:string;accent:string;pattern:Pattern;overlay:string|null;slots:Rect[];layers:Layer[];status:"draft"|"published";updatedAt:string};
export type Package={id:string;name:string;description:string;price:number;shots:number;retakes:number;printSheets:number;gif:boolean;motion:boolean;active:boolean};
export type Settings={boothName:string;location:string;countdown:number;paymentMinutes:number};
export type OrderStatus="pending"|"paid"|"failed"|"expired"|"canceled"|"completed";
export type Order={id:string;package:Package;frame:Frame;amount:number;status:OrderStatus;createdAt:string;expiresAt:string;paidAt:string|null;completedAt:string|null;emailStatus:"none"|"demo";emailMasked:string|null;printRequested:boolean};
export const defaultSettings:Settings={boothName:"Booth 01",location:"Studio Bandung",countdown:3,paymentMinutes:10};
export const defaultPackages:Package[]=[{id:"classic",name:"Classic Strip",description:"Untuk satu momen yang tak terlupakan.",price:20000,shots:3,retakes:2,printSheets:1,gif:true,motion:true,active:true},{id:"party",name:"Studio Party",description:"Lebih banyak pose, lebih banyak kenangan.",price:35000,shots:4,retakes:3,printSheets:2,gif:true,motion:true,active:true}];
export const themes=[{key:"indie",name:"Perunggu",short:"Indie Nights",label:"AFTER HOURS",desc:"Nuansa musik indie, analog dan hangat. Desain orisinal bernuansa konser.",color:"#e9ddc5",accent:"#873c36",footer:"keep the good moments"},{key:"cosmic",name:"Avengers / MCU",short:"Cosmic Heroes",label:"COSMIC HEROES",desc:"Energi superhero sinematik dengan grafis komik orisinal.",color:"#171e38",accent:"#ffcc65",footer:"the universe is ours"},{key:"newyear",name:"Tahun Baru",short:"Midnight 2027",label:"HELLO 2027",desc:"Hitung mundur tengah malam, kilau emas dan konfeti.",color:"#191827",accent:"#f6c96d",footer:"a new chapter"},{key:"christmas",name:"Natal",short:"Merry & Bright",label:"MERRY & BRIGHT",desc:"Musim hangat dengan ornamen, bintang dan warna Natal.",color:"#24453c",accent:"#ffdfae",footer:"joy • love • together"}] as const;
export const filters=[{id:"original",name:"Original",css:"none"},{id:"mono",name:"B & W",css:"grayscale(1) contrast(1.14)"},{id:"vintage",name:"Analog",css:"sepia(.32) saturate(.78) contrast(.94) brightness(1.06)"},{id:"warm",name:"Warm",css:"sepia(.18) saturate(1.16) brightness(1.07)"},{id:"cool",name:"Cool",css:"hue-rotate(10deg) saturate(.84) contrast(1.06)"},{id:"dream",name:"Soft Rose",css:"saturate(.79) brightness(1.12) contrast(.9)"}] as const;
export type FilterId=typeof filters[number]["id"];
export const filterCss=(id:string)=>filters.find(f=>f.id===id)?.css??"none";
export const layoutName=(l:Layout)=>l==="strip"?"2 × 6 in · Strip":"4 × 6 in · Collage";
export const dimensions=(l:Layout)=>l==="strip"?{width:600,height:1800}:{width:1200,height:1800};
export function presetSlots(l:Layout):Rect[]{return l==="strip"?[0,1,2].map(i=>({id:"slot-"+(i+1),x:.075,y:.1+i*.269,w:.85,h:.236})):[0,1,2,3].map(i=>({id:"slot-"+(i+1),x:.055+(i%2)*.46,y:.145+Math.floor(i/2)*.375,w:.425,h:.34}))}
function layers(title:string,footer:string,color:string,l:Layout):Layer[]{return [{id:"title",type:"text",x:.035,y:.022,w:.93,h:.062,text:title,color,size:l==="strip"?.063:.047},{id:"footer",type:"text",x:.04,y:.916,w:.92,h:.055,text:footer,color,size:l==="strip"?.042:.034}]}
export const seedFrames:Frame[]=themes.flatMap(t=>(["strip","postcard"] as Layout[]).map(layout=>({id:t.key+"-"+layout,name:t.short,theme:t.name,description:t.desc,layout,color:t.color,accent:t.accent,pattern:t.key,overlay:null,slots:presetSlots(layout),layers:layers(t.label,t.footer,t.accent,layout),status:"published",updatedAt:"2026-11-26T00:00:00.000Z"})));
export function blankFrame(layout:Layout="strip"):Frame{return {id:crypto.randomUUID(),name:"Frame baru",theme:"Koleksi baru",description:"",layout,color:"#f6ede0",accent:"#342a2c",pattern:"plain",overlay:null,slots:presetSlots(layout),layers:layers("KILAS.","good times","#342a2c",layout),status:"draft",updatedAt:new Date().toISOString()}}
export const uid=(p:string)=>p+"-"+crypto.randomUUID().slice(0,8);
export const money=(n:number)=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
export const orderTime=(v:string)=>new Intl.DateTimeFormat("id-ID",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Jakarta"}).format(new Date(v));
export const statusNames:Record<OrderStatus,string>={pending:"Menunggu",paid:"Dibayar (demo)",failed:"Gagal",expired:"Kedaluwarsa",canceled:"Dibatalkan",completed:"Selesai"};
export const demoPhoto=(n:number)=>"/demo/pose-"+((n%4)+1)+".jpg";

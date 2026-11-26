import { PrismaClient, Role } from '@prisma/client';
import { createHash } from 'node:crypto';
const prisma = new PrismaClient();
const catalog = [
 ['Sonic Air Pro Earbuds','Audio',5490,7490,'earbuds'],['Pulse Smartwatch X2','Wearables',8990,11990,'watch'],['65W GaN Fast Charger','Chargers',3290,4490,'charger'],['PowerMax 20000mAh Bank','Power',6990,8990,'powerbank'],['MagSafe Clear Case','Phone Cases',1490,1990,'case'],['Neon LED Desk Strip','Smart Home',2490,3290,'led'],['Breeze Mini Rechargeable Fan','Trending',2990,3990,'fan'],['Pocket Phone Gimbal','Camera Gear',11990,14990,'camera'],['Studio Wireless Headphones','Audio',7990,9990,'headphones'],['Smart Fitness Band 5','Wearables',3990,5490,'band'],['Dual USB-C Car Charger','Chargers',1890,2490,'carcharger'],['Slim 10000mAh Power Bank','Power',4490,5990,'powerbank-slim'],['Shockproof Armor Case','Phone Cases',1790,2390,'armor-case'],['RGB Gaming Light Bars','Smart Home',5990,7490,'lightbars'],['Turbo Pocket Fan','Trending',1990,2790,'pocketfan'],['Mini Action Camera 4K','Camera Gear',16990,21990,'actioncam'],['Bluetooth Speaker Mini','Audio',3490,4990,'speaker'],['Wireless Charging Stand','Chargers',2790,3690,'stand'],['Magnetic Ring Holder','Phone Cases',990,1490,'ring'],['USB-C Hub 6-in-1','Accessories',4990,6490,'hub'],['Selfie Ring Light','Camera Gear',1590,2190,'ringlight'],['Portable Blender Bottle','Trending',4990,6490,'blender'],['Smart Plug Wi-Fi','Smart Home',2290,2990,'smartplug'],['Braided Type-C Cable 2m','Accessories',790,1190,'cable']
] as const;
async function main(){
 const categories=['Audio','Wearables','Chargers','Power','Phone Cases','Smart Home','Trending','Camera Gear','Accessories'];
 const ids=new Map<string,string>();
 for(const name of categories){const c=await prisma.category.upsert({where:{slug:name.toLowerCase().replaceAll(' ','-')},update:{},create:{name,slug:name.toLowerCase().replaceAll(' ','-')}});ids.set(name,c.id)}
 for(let i=0;i<catalog.length;i++){const [name,category,price,compare,slug]=catalog[i];await prisma.product.upsert({where:{slug},update:{},create:{name,slug,description:`Meet your new everyday essential. ${name} brings thoughtful design, reliable performance and excellent value. Available with fast delivery across Pakistan.`,categoryId:ids.get(category) ?? ids.get('Accessories')!,sku:`GG-${String(i+1).padStart(4,'0')}`,price,compareAtPrice:compare,costPrice:Math.round(price*.62),images:`https://images.unsplash.com/photo-1505740420928-5e560c06d30b?auto=format&fit=crop&w=800&q=80`,rating:4.7,reviewCount:18+i,status:'ACTIVE',inventory:{create:{quantity:12+i}}}})}
 await prisma.coupon.upsert({where:{code:'GALI10'},update:{},create:{code:'GALI10',type:'PERCENT',value:10,minOrder:3000}});
 await prisma.coupon.upsert({where:{code:'WELCOME500'},update:{},create:{code:'WELCOME500',type:'FIXED',value:500,minOrder:5000}});
 await prisma.user.upsert({where:{email:'admin@gadgetgali.pk'},update:{},create:{name:'Gadget Gali Admin',email:'admin@gadgetgali.pk',passwordHash:createHash('sha256').update('ChangeMe123!').digest('hex'),role:Role.ADMIN}});
 console.log('Seeded 24 products, categories, coupons and admin account. Change the demo password before deployment.');
}
main().catch(e=>{console.error(e);process.exit(1)}).finally(()=>prisma.$disconnect());

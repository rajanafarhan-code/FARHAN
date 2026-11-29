import { PrismaClient, Role, ProductStatus } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();
const catalog = [
  ['Sonic Air Pro Earbuds','Audio',5490,7490,'sonic-air-pro-earbuds'],
  ['Pulse Smartwatch X2','Wearables',8990,11990,'pulse-smartwatch-x2'],
  ['65W GaN Fast Charger','Chargers',3290,4490,'65w-gan-fast-charger'],
  ['PowerMax 20000mAh Bank','Power',6490,8490,'powermax-20000mah-bank'],
  ['MagSafe Clear Case','Phone Cases',1490,1990,'magsafe-clear-case'],
  ['Smart LED Light Strip','Smart Home',2990,3990,'smart-led-light-strip'],
  ['Mini Bluetooth Speaker','Audio',3990,5490,'mini-bluetooth-speaker'],
  ['Wireless Charging Stand','Chargers',4490,5990,'wireless-charging-stand'],
  ['USB-C Hub 7-in-1','Accessories',5990,7990,'usb-c-hub-7-in-1'],
  ['Portable Blender','Kitchen',4990,6990,'portable-blender'],
  ['Digital Kitchen Scale','Kitchen',2490,3290,'digital-kitchen-scale'],
  ['Rechargeable Desk Lamp','Home',3590,4790,'rechargeable-desk-lamp'],
  ['1080p Wi-Fi Camera','Smart Home',7990,9990,'1080p-wifi-camera'],
  ['Bluetooth Tracker Tag','Accessories',2990,3990,'bluetooth-tracker-tag'],
  ['Foldable Phone Stand','Accessories',1290,1790,'foldable-phone-stand'],
  ['Car Phone Mount','Accessories',1990,2790,'car-phone-mount'],
  ['Gaming Headset','Audio',7490,9990,'gaming-headset'],
  ['Mechanical Keyboard','Accessories',11990,14990,'mechanical-keyboard'],
  ['Wireless Mouse','Accessories',3990,5490,'wireless-mouse'],
  ['Smart Plug Wi-Fi','Smart Home',2490,3490,'smart-plug-wifi'],
  ['Air Fryer Accessories Set','Kitchen',3290,4490,'air-fryer-accessories-set'],
  ['Vacuum Travel Mug','Home',2790,3790,'vacuum-travel-mug'],
  ['Ring Light with Tripod','Camera Gear',4990,6990,'ring-light-with-tripod'],
  ['Tripod Selfie Stick','Camera Gear',2990,3990,'tripod-selfie-stick'],
  ['Wireless Lavalier Mic','Camera Gear',8990,11990,'wireless-lavalier-mic'],
  ['Screen Cleaning Kit','Accessories',990,1490,'screen-cleaning-kit'],
  ['USB-C Cable 2m','Chargers',1290,1790,'usb-c-cable-2m'],
  ['Multi-Port USB Charger','Chargers',3990,5490,'multi-port-usb-charger'],
  ['Laptop Cooling Stand','Accessories',5490,7490,'laptop-cooling-stand'],
  ['Mini Projector','Trending',24990,29990,'mini-projector'],
  ['Smart Water Bottle','Trending',4990,6990,'smart-water-bottle'],
  ['Portable Neck Fan','Trending',3290,4490,'portable-neck-fan'],
  ['Digital Alarm Clock','Home',2990,3990,'digital-alarm-clock'],
  ['Travel Adapter Universal','Chargers',2490,3490,'travel-adapter-universal'],
] as const;

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword || adminPassword.length < 12) {
    throw new Error('Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters before seeding.');
  }
  const categories = ['Audio','Wearables','Chargers','Power','Phone Cases','Smart Home','Kitchen','Home','Accessories','Camera Gear','Trending'];
  const ids = new Map<string, string>();
  for (const name of categories) {
    const slug = name.toLowerCase().replaceAll(' ', '-');
    const category = await prisma.category.upsert({ where: { slug }, update: { name }, create: { name, slug } });
    ids.set(name, category.id);
  }
  for (const [index, [name, category, price, compareAtPrice, slug]] of catalog.entries()) {
    const product = await prisma.product.upsert({
      where: { slug },
      update: {},
      create: {
        name, slug, description: `${name} — a thoughtfully selected everyday essential. Contact us for product details and availability.`,
        categoryId: ids.get(category)!, sku: `GG-${String(index + 1).padStart(4, '0')}`,
        price, compareAtPrice, status: ProductStatus.ACTIVE, images: '',
      },
    });
    await prisma.inventory.upsert({
      where: { productId_variantId: { productId: product.id, variantId: null } },
      update: {}, create: { productId: product.id, quantity: 0 },
    });
  }
  const passwordHash = await hash(adminPassword, 12);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash, role: Role.ADMIN },
    create: { name: 'Gadget Gali Admin', email: adminEmail, passwordHash, role: Role.ADMIN },
  });
  await prisma.setting.upsert({ where: { key: 'brandMain' }, update: {}, create: { key: 'brandMain', value: '#0A1128' } });
  await prisma.setting.upsert({ where: { key: 'brandAccent' }, update: {}, create: { key: 'brandAccent', value: '#FFB400' } });
  console.log(`Seeded ${catalog.length} products, ${categories.length} categories, and the configured admin account. Inventory starts at zero; enter verified stock in admin before selling.`);
}

main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => { await prisma.$disconnect(); });

import 'reflect-metadata';
import { faker } from '@faker-js/faker/locale/es';
import { AppDataSource } from '../config/data-source';
import { User, UserRole } from '../entities/user.entity';
import { Category } from '../entities/category.entity';
import { Product } from '../entities/product.entity';
import { Order, OrderStatus, PaymentStatus } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { slugify } from '../utils/helpers';

const PC_CATEGORIES = [
  { name: 'Procesadores', description: 'CPUs Intel y AMD para todo tipo de configuraciones' },
  { name: 'Tarjetas Gráficas', description: 'GPUs NVIDIA y AMD para gaming y workstations' },
  { name: 'Placas Base', description: 'Motherboards para Intel y AMD' },
  { name: 'Memoria RAM', description: 'Módulos DDR4 y DDR5 de alta velocidad' },
  { name: 'Almacenamiento SSD', description: 'Unidades SSD NVMe y SATA' },
  { name: 'Almacenamiento HDD', description: 'Discos duros mecánicos de alta capacidad' },
  { name: 'Fuentes de Poder', description: 'PSUs certificadas 80+ de diferentes potencias' },
  { name: 'Gabinetes', description: 'Cases ATX, Micro-ATX y Mini-ITX' },
  { name: 'Refrigeración', description: 'Coolers de aire y refrigeración líquida' },
  { name: 'Periféricos', description: 'Teclados, mouse y accesorios gaming' },
  { name: 'Monitores', description: 'Pantallas gaming y profesionales' },
];

const PC_BRANDS = {
  'Procesadores': ['Intel', 'AMD'],
  'Tarjetas Gráficas': ['NVIDIA', 'AMD', 'ASUS', 'MSI', 'Gigabyte', 'EVGA'],
  'Placas Base': ['ASUS', 'MSI', 'Gigabyte', 'ASRock'],
  'Memoria RAM': ['Corsair', 'G.Skill', 'Kingston', 'Crucial', 'TeamGroup'],
  'Almacenamiento SSD': ['Samsung', 'Western Digital', 'Crucial', 'Kingston', 'Seagate'],
  'Almacenamiento HDD': ['Seagate', 'Western Digital', 'Toshiba'],
  'Fuentes de Poder': ['Corsair', 'EVGA', 'Seasonic', 'Cooler Master', 'be quiet!'],
  'Gabinetes': ['NZXT', 'Corsair', 'Fractal Design', 'Lian Li', 'Cooler Master'],
  'Refrigeración': ['Noctua', 'Corsair', 'be quiet!', 'Cooler Master', 'NZXT'],
  'Periféricos': ['Logitech', 'Razer', 'SteelSeries', 'HyperX', 'Corsair'],
  'Monitores': ['ASUS', 'LG', 'Samsung', 'BenQ', 'Dell', 'Acer'],
};

const PRODUCT_TEMPLATES: Record<string, { names: string[], specs: () => Record<string, any> }> = {
  'Procesadores': {
    names: [
      'Intel Core i9-14900K', 'Intel Core i7-14700K', 'Intel Core i5-14600K',
      'AMD Ryzen 9 7950X', 'AMD Ryzen 7 7800X3D', 'AMD Ryzen 5 7600X',
      'Intel Core i9-13900K', 'AMD Ryzen 9 7900X', 'Intel Core i5-13400F'
    ],
    specs: () => ({
      cores: faker.helpers.arrayElement([6, 8, 12, 16, 24]),
      threads: faker.helpers.arrayElement([12, 16, 24, 32]),
      base_clock: `${faker.number.float({ min: 3.0, max: 4.5, fractionDigits: 1 })} GHz`,
      boost_clock: `${faker.number.float({ min: 4.5, max: 5.8, fractionDigits: 1 })} GHz`,
      tdp: `${faker.helpers.arrayElement([65, 105, 125, 170, 253])}W`,
      socket: faker.helpers.arrayElement(['LGA1700', 'AM5', 'LGA1200', 'AM4']),
    }),
  },
  'Tarjetas Gráficas': {
    names: [
      'NVIDIA GeForce RTX 4090', 'NVIDIA GeForce RTX 4080 Super', 'NVIDIA GeForce RTX 4070 Ti',
      'AMD Radeon RX 7900 XTX', 'AMD Radeon RX 7800 XT', 'NVIDIA GeForce RTX 4060 Ti',
      'AMD Radeon RX 7600', 'NVIDIA GeForce RTX 4070', 'NVIDIA GeForce RTX 4080'
    ],
    specs: () => ({
      vram: `${faker.helpers.arrayElement([8, 12, 16, 24])} GB GDDR6X`,
      cuda_cores: faker.number.int({ min: 3000, max: 16000 }),
      boost_clock: `${faker.number.int({ min: 2200, max: 2800 })} MHz`,
      tdp: `${faker.helpers.arrayElement([160, 200, 285, 320, 450])}W`,
      outputs: 'HDMI 2.1, 3x DisplayPort 1.4a',
    }),
  },
  'Placas Base': {
    names: [
      'ASUS ROG Strix Z790-E Gaming', 'MSI MAG Z790 Tomahawk', 'Gigabyte Z790 Aorus Elite',
      'ASUS ROG Crosshair X670E Hero', 'MSI MEG X670E ACE', 'ASRock B650 Steel Legend',
      'Gigabyte B650 Aorus Elite AX', 'ASUS TUF Gaming B650-Plus', 'MSI PRO B650-P'
    ],
    specs: () => ({
      socket: faker.helpers.arrayElement(['LGA1700', 'AM5']),
      chipset: faker.helpers.arrayElement(['Z790', 'B760', 'X670E', 'B650']),
      form_factor: faker.helpers.arrayElement(['ATX', 'Micro-ATX', 'Mini-ITX']),
      memory_slots: faker.helpers.arrayElement([2, 4]),
      max_memory: `${faker.helpers.arrayElement([64, 128, 192])} GB`,
      pcie_slots: faker.number.int({ min: 1, max: 3 }),
      m2_slots: faker.number.int({ min: 2, max: 4 }),
    }),
  },
  'Memoria RAM': {
    names: [
      'Corsair Vengeance DDR5 32GB (2x16GB)', 'G.Skill Trident Z5 RGB 32GB (2x16GB)',
      'Kingston Fury Beast DDR5 16GB (2x8GB)', 'Crucial DDR5 32GB (2x16GB)',
      'TeamGroup T-Force Delta RGB 32GB', 'Corsair Dominator Platinum RGB 64GB',
      'G.Skill Ripjaws S5 32GB', 'Kingston Fury Renegade 32GB'
    ],
    specs: () => ({
      type: faker.helpers.arrayElement(['DDR4', 'DDR5']),
      capacity: `${faker.helpers.arrayElement([16, 32, 64])} GB`,
      speed: `${faker.helpers.arrayElement([3200, 3600, 5200, 5600, 6000, 6400])} MHz`,
      latency: `CL${faker.helpers.arrayElement([16, 18, 30, 32, 36])}`,
      rgb: faker.datatype.boolean(),
    }),
  },
  'Almacenamiento SSD': {
    names: [
      'Samsung 990 Pro 2TB NVMe', 'WD Black SN850X 1TB', 'Crucial T700 2TB',
      'Kingston KC3000 1TB', 'Seagate FireCuda 530 2TB', 'Samsung 980 Pro 1TB',
      'WD Blue SN580 1TB', 'Crucial P5 Plus 2TB'
    ],
    specs: () => ({
      capacity: `${faker.helpers.arrayElement([500, 1000, 2000, 4000])} GB`,
      interface: faker.helpers.arrayElement(['NVMe PCIe 4.0', 'NVMe PCIe 5.0', 'SATA III']),
      read_speed: `${faker.number.int({ min: 3500, max: 12000 })} MB/s`,
      write_speed: `${faker.number.int({ min: 3000, max: 10000 })} MB/s`,
      form_factor: 'M.2 2280',
    }),
  },
  'Almacenamiento HDD': {
    names: [
      'Seagate Barracuda 4TB', 'WD Blue 2TB', 'Toshiba P300 3TB',
      'Seagate IronWolf 8TB NAS', 'WD Red Plus 6TB', 'WD Black 4TB',
      'Seagate Exos 16TB Enterprise'
    ],
    specs: () => ({
      capacity: `${faker.helpers.arrayElement([1, 2, 4, 6, 8, 12, 16])} TB`,
      rpm: faker.helpers.arrayElement([5400, 7200]),
      cache: `${faker.helpers.arrayElement([64, 128, 256])} MB`,
      interface: 'SATA III 6Gb/s',
    }),
  },
  'Fuentes de Poder': {
    names: [
      'Corsair RM850x 850W', 'EVGA SuperNOVA 750 G6', 'Seasonic Focus GX-750',
      'be quiet! Straight Power 11 850W', 'Corsair HX1000i 1000W', 'Cooler Master V850 SFX',
      'EVGA SuperNOVA 1000 G7', 'Seasonic Prime TX-1000'
    ],
    specs: () => ({
      wattage: `${faker.helpers.arrayElement([550, 650, 750, 850, 1000, 1200])}W`,
      certification: faker.helpers.arrayElement(['80+ Gold', '80+ Platinum', '80+ Titanium']),
      modular: faker.helpers.arrayElement(['Full Modular', 'Semi Modular', 'No Modular']),
      fan_size: '135mm',
      warranty: `${faker.helpers.arrayElement([7, 10, 12])} años`,
    }),
  },
  'Gabinetes': {
    names: [
      'NZXT H7 Flow', 'Corsair 4000D Airflow', 'Fractal Design Meshify 2',
      'Lian Li O11 Dynamic EVO', 'Cooler Master MasterBox TD500 Mesh',
      'NZXT H510 Elite', 'Fractal Design Torrent', 'Corsair 5000D Airflow'
    ],
    specs: () => ({
      form_factor: faker.helpers.arrayElement(['ATX', 'Micro-ATX', 'Mini-ITX']),
      max_gpu_length: `${faker.number.int({ min: 300, max: 400 })}mm`,
      max_cooler_height: `${faker.number.int({ min: 160, max: 185 })}mm`,
      drive_bays_35: faker.number.int({ min: 1, max: 4 }),
      drive_bays_25: faker.number.int({ min: 2, max: 6 }),
      included_fans: faker.number.int({ min: 1, max: 4 }),
    }),
  },
  'Refrigeración': {
    names: [
      'Noctua NH-D15', 'Corsair iCUE H150i Elite', 'be quiet! Dark Rock Pro 4',
      'NZXT Kraken X73', 'Cooler Master Hyper 212', 'Arctic Liquid Freezer II 360',
      'Noctua NH-U12S', 'Corsair iCUE H100i RGB Pro XT'
    ],
    specs: () => ({
      type: faker.helpers.arrayElement(['Air Cooler', 'AIO Liquid 240mm', 'AIO Liquid 280mm', 'AIO Liquid 360mm']),
      tdp_support: `${faker.helpers.arrayElement([150, 200, 250, 300])}W`,
      noise_level: `${faker.number.int({ min: 20, max: 40 })} dBA`,
      fan_rpm: `${faker.number.int({ min: 500, max: 2500 })} RPM`,
      rgb: faker.datatype.boolean(),
    }),
  },
  'Periféricos': {
    names: [
      'Logitech G Pro X Superlight', 'Razer DeathAdder V3', 'SteelSeries Apex Pro',
      'HyperX Alloy Origins', 'Corsair K100 RGB', 'Logitech G915 TKL',
      'Razer BlackWidow V4', 'SteelSeries Aerox 5 Wireless'
    ],
    specs: () => ({
      type: faker.helpers.arrayElement(['Teclado Mecánico', 'Mouse Gaming', 'Headset', 'Mousepad']),
      connectivity: faker.helpers.arrayElement(['Wired', 'Wireless', '2.4GHz + Bluetooth']),
      rgb: faker.datatype.boolean(),
      switches: faker.helpers.arrayElement(['Cherry MX Red', 'Cherry MX Brown', 'Razer Optical', 'N/A']),
    }),
  },
  'Monitores': {
    names: [
      'ASUS ROG Swift PG27AQN 27" 360Hz', 'LG 27GP950-B 27" 4K 144Hz',
      'Samsung Odyssey G7 32" 240Hz', 'BenQ ZOWIE XL2546K 24.5" 240Hz',
      'Dell Alienware AW3423DW 34" OLED', 'Acer Predator X27 27" 4K',
      'ASUS ProArt PA32UCG-K 32" 4K', 'LG UltraGear 45GR95QE 45" OLED'
    ],
    specs: () => ({
      size: `${faker.helpers.arrayElement([24, 27, 32, 34, 45])}"`,
      resolution: faker.helpers.arrayElement(['1920x1080', '2560x1440', '3840x2160', '3440x1440']),
      refresh_rate: `${faker.helpers.arrayElement([144, 165, 240, 360])} Hz`,
      panel_type: faker.helpers.arrayElement(['IPS', 'VA', 'OLED', 'TN']),
      response_time: `${faker.helpers.arrayElement([0.5, 1, 4])} ms`,
      hdr: faker.helpers.arrayElement(['HDR400', 'HDR600', 'HDR1000', 'No']),
    }),
  },
};

async function seed() {
  console.log('🌱 Iniciando seeding...\n');

  try {
    await AppDataSource.initialize();
    console.log('✅ Conexión a base de datos establecida\n');

    // Limpiar tablas existentes (en orden por foreign keys)
    console.log('🧹 Limpiando tablas existentes...');
    await AppDataSource.createQueryBuilder().delete().from(OrderItem).execute();
    await AppDataSource.createQueryBuilder().delete().from(Order).execute();
    await AppDataSource.createQueryBuilder().delete().from(Product).execute();
    await AppDataSource.createQueryBuilder().delete().from(Category).execute();
    await AppDataSource.createQueryBuilder().delete().from(User).execute();
    console.log('✅ Tablas limpiadas\n');

    // Crear usuarios
    console.log('👤 Creando usuarios...');
    const userRepository = AppDataSource.getRepository(User);
    
    // Admin user
    const admin = userRepository.create({
      firstName: 'Admin',
      lastName: 'Sistema',
      email: 'admin@pccomponents.com',
      password: 'admin123',
      role: UserRole.ADMIN,
      phone: '+34 600 000 000',
      address: 'Calle Principal 1, Madrid, España',
    });
    await userRepository.save(admin);

    // Regular users
    const users: User[] = [admin];
    for (let i = 0; i < 10; i++) {
      const user = userRepository.create({
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        email: faker.internet.email().toLowerCase(),
        password: 'password123',
        role: UserRole.CUSTOMER,
        phone: faker.phone.number(),
        address: `${faker.location.streetAddress()}, ${faker.location.city()}, ${faker.location.country()}`,
      });
      await userRepository.save(user);
      users.push(user);
    }
    console.log(`✅ ${users.length} usuarios creados\n`);

    // Crear categorías
    console.log('📁 Creando categorías...');
    const categoryRepository = AppDataSource.getRepository(Category);
    const categories: Category[] = [];
    
    for (const cat of PC_CATEGORIES) {
      const category = categoryRepository.create({
        name: cat.name,
        slug: slugify(cat.name),
        description: cat.description,
        imageUrl: faker.image.urlPicsumPhotos({ width: 400, height: 300 }),
        isActive: true,
      });
      await categoryRepository.save(category);
      categories.push(category);
    }
    console.log(`✅ ${categories.length} categorías creadas\n`);

    // Crear productos
    console.log('📦 Creando productos...');
    const productRepository = AppDataSource.getRepository(Product);
    const products: Product[] = [];

    for (const category of categories) {
      const template = PRODUCT_TEMPLATES[category.name];
      const brands = PC_BRANDS[category.name as keyof typeof PC_BRANDS] || ['Generic'];
      
      if (template) {
        for (const productName of template.names) {
          const price = faker.number.float({ min: 50, max: 2500, fractionDigits: 2 });
          const hasDiscount = faker.datatype.boolean({ probability: 0.3 });
          
          const product = productRepository.create({
            name: productName,
            slug: slugify(productName),
            description: faker.commerce.productDescription() + ' ' + faker.lorem.paragraph(),
            price: price,
            salePrice: hasDiscount ? parseFloat((price * 0.85).toFixed(2)) : undefined,
            stock: faker.number.int({ min: 0, max: 100 }),
            sku: faker.string.alphanumeric(8).toUpperCase(),
            brand: faker.helpers.arrayElement(brands),
            imageUrl: faker.image.urlPicsumPhotos({ width: 600, height: 600 }),
            images: [
              faker.image.urlPicsumPhotos({ width: 600, height: 600 }),
              faker.image.urlPicsumPhotos({ width: 600, height: 600 }),
              faker.image.urlPicsumPhotos({ width: 600, height: 600 }),
            ],
            specifications: template.specs(),
            categoryId: category.id,
            isActive: true,
            isFeatured: faker.datatype.boolean({ probability: 0.2 }),
          });
          await productRepository.save(product);
          products.push(product);
        }
      }
    }
    console.log(`✅ ${products.length} productos creados\n`);

    // Crear órdenes
    console.log('🛒 Creando órdenes...');
    const orderRepository = AppDataSource.getRepository(Order);
    const orderItemRepository = AppDataSource.getRepository(OrderItem);
    let orderCount = 0;

    const customers = users.filter(u => u.role === UserRole.CUSTOMER);
    
    for (const customer of customers) {
      const numOrders = faker.number.int({ min: 1, max: 5 });
      
      for (let i = 0; i < numOrders; i++) {
        const orderProducts = faker.helpers.arrayElements(
          products.filter(p => p.stock > 0),
          { min: 1, max: 4 }
        );

        let subtotal = 0;
        const orderItems: OrderItem[] = [];

        for (const product of orderProducts) {
          const quantity = faker.number.int({ min: 1, max: 3 });
          const unitPrice = product.salePrice || product.price;
          const totalPrice = unitPrice * quantity;
          subtotal += totalPrice;

          const orderItem = orderItemRepository.create({
            productId: product.id,
            productName: product.name,
            unitPrice: unitPrice,
            quantity: quantity,
            totalPrice: totalPrice,
          });
          orderItems.push(orderItem);
        }

        const tax = subtotal * 0.21;
        const shippingCost = subtotal > 100 ? 0 : 9.99;
        const total = subtotal + tax + shippingCost;

        const order = orderRepository.create({
          orderNumber: `ORD-${Date.now().toString(36).toUpperCase()}-${faker.string.alphanumeric(4).toUpperCase()}`,
          userId: customer.id,
          status: faker.helpers.arrayElement(Object.values(OrderStatus)),
          paymentStatus: faker.helpers.arrayElement(Object.values(PaymentStatus)),
          subtotal: parseFloat(subtotal.toFixed(2)),
          tax: parseFloat(tax.toFixed(2)),
          shippingCost: shippingCost,
          total: parseFloat(total.toFixed(2)),
          shippingAddress: faker.location.streetAddress(),
          shippingCity: faker.location.city(),
          shippingPostalCode: faker.location.zipCode(),
          shippingCountry: faker.location.country(),
          notes: faker.datatype.boolean() ? faker.lorem.sentence() : null,
        });

        const savedOrder = await orderRepository.save(order);
        
        for (const item of orderItems) {
          item.orderId = savedOrder.id;
          await orderItemRepository.save(item);
        }
        
        orderCount++;
      }
    }
    console.log(`✅ ${orderCount} órdenes creadas\n`);

    console.log('═'.repeat(50));
    console.log('🎉 Seeding completado exitosamente!');
    console.log('═'.repeat(50));
    console.log('\n📊 Resumen:');
    console.log(`   👤 Usuarios: ${users.length}`);
    console.log(`   📁 Categorías: ${categories.length}`);
    console.log(`   📦 Productos: ${products.length}`);
    console.log(`   🛒 Órdenes: ${orderCount}`);
    console.log('\n🔐 Usuario admin:');
    console.log('   Email: admin@pccomponents.com');
    console.log('   Password: admin123');
    console.log('\n👤 Usuarios de prueba:');
    console.log('   Password: password123');

  } catch (error) {
    console.error('❌ Error durante el seeding:', error);
    process.exit(1);
  } finally {
    await AppDataSource.destroy();
    process.exit(0);
  }
}

seed();

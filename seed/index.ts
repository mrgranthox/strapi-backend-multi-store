/**
 * Seed data for Strapi CMS
 */

export default async function seed(strapi) {
  console.log('Starting seed process...');

  try {
    // Seed categories
    await seedCategories(strapi);
    
    // Seed products
    await seedProducts(strapi);
    
    // Seed banners
    await seedBanners(strapi);
    
    // Seed promotions
    await seedPromotions(strapi);
    
    // Seed stores
    await seedStores(strapi);
    
    console.log('Seed process completed successfully!');
  } catch (error) {
    console.error('Seed process failed:', error);
    throw error;
  }
}

async function seedCategories(strapi) {
  console.log('Seeding categories...');
  
  const categories = [
    {
      name: 'Groceries',
      slug: 'groceries',
      description: 'Fresh groceries and food items',
      isActive: true,
    },
    {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Electronic devices and accessories',
      isActive: true,
    },
    {
      name: 'Fashion',
      slug: 'fashion',
      description: 'Clothing and fashion accessories',
      isActive: true,
    },
  ];

  for (const categoryData of categories) {
    try {
      const existingCategory = await strapi.query('api::category.category').findOne({
        where: { slug: categoryData.slug },
      });

      if (!existingCategory) {
        await strapi.query('api::category.category').create({
          data: categoryData,
        });
        console.log(`Created category: ${categoryData.name}`);
      } else {
        console.log(`Category already exists: ${categoryData.name}`);
      }
    } catch (error) {
      console.error(`Error creating category ${categoryData.name}:`, error);
    }
  }
}

async function seedProducts(strapi) {
  console.log('Seeding products...');
  
  // Get categories for product assignment
  const groceriesCategory = await strapi.query('api::category.category').findOne({
    where: { slug: 'groceries' },
  });
  
  const electronicsCategory = await strapi.query('api::category.category').findOne({
    where: { slug: 'electronics' },
  });

  const products = [
    {
      name: 'Organic Apples',
      slug: 'organic-apples',
      description: 'Fresh organic apples from local farms',
      price: 4.99,
      sku: 'APL-001',
      stockStatus: 'in_stock',
      category: groceriesCategory?.id,
      featured: true,
      attributes: {
        size: 'Medium',
        color: 'Red',
        weight: '1 lb'
      },
      nutritionInfo: {
        calories: 95,
        fiber: '4g',
        vitaminC: '14%'
      },
      isActive: true,
    },
    {
      name: 'Wireless Headphones',
      slug: 'wireless-headphones',
      description: 'High-quality wireless Bluetooth headphones with noise cancellation',
      price: 99.99,
      sku: 'ELEC-123',
      stockStatus: 'in_stock',
      category: electronicsCategory?.id,
      featured: true,
      attributes: {
        brand: 'TechSound',
        color: 'Black',
        connectivity: 'Bluetooth 5.0',
        batteryLife: '30 hours'
      },
      isActive: true,
    },
    {
      name: 'Cotton T-Shirt',
      slug: 'cotton-t-shirt',
      description: 'Comfortable 100% cotton t-shirt in various sizes',
      price: 19.99,
      sku: 'FASH-456',
      stockStatus: 'in_stock',
      category: null, // Will be assigned to fashion category if it exists
      featured: false,
      attributes: {
        material: '100% Cotton',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['White', 'Black', 'Blue']
      },
      isActive: true,
    },
  ];

  for (const productData of products) {
    try {
      const existingProduct = await strapi.query('api::product.product').findOne({
        where: { sku: productData.sku },
      });

      if (!existingProduct) {
        await strapi.query('api::product.product').create({
          data: productData,
        });
        console.log(`Created product: ${productData.name}`);
      } else {
        console.log(`Product already exists: ${productData.name}`);
      }
    } catch (error) {
      console.error(`Error creating product ${productData.name}:`, error);
    }
  }
}

async function seedBanners(strapi) {
  console.log('Seeding banners...');
  
  const banners = [
    {
      title: 'Welcome Sale - 20% Off Everything!',
      link: '/promotions/welcome-sale',
      isActive: true,
    },
    {
      title: 'Free Delivery on Orders Over $50',
      link: '/delivery-info',
      isActive: true,
    },
    {
      title: 'New Arrivals - Check Out Our Latest Products',
      link: '/products?sort=newest',
      isActive: true,
    },
  ];

  for (const bannerData of banners) {
    try {
      const existingBanner = await strapi.query('api::banner.banner').findOne({
        where: { title: bannerData.title },
      });

      if (!existingBanner) {
        await strapi.query('api::banner.banner').create({
          data: bannerData,
        });
        console.log(`Created banner: ${bannerData.title}`);
      } else {
        console.log(`Banner already exists: ${bannerData.title}`);
      }
    } catch (error) {
      console.error(`Error creating banner ${bannerData.title}:`, error);
    }
  }
}

async function seedPromotions(strapi) {
  console.log('Seeding promotions...');
  
  const now = new Date();
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  const promotions = [
    {
      title: 'Black Friday Sale',
      description: 'Massive discounts on all electronics and fashion items',
      discountType: 'percentage',
      discountValue: 20,
      startDate: now,
      endDate: nextWeek,
      active: true,
    },
    {
      title: 'Free Shipping Weekend',
      description: 'Free shipping on all orders this weekend only',
      discountType: 'fixed',
      discountValue: 9.99,
      startDate: now,
      endDate: nextWeek,
      active: true,
    },
    {
      title: 'Holiday Special',
      description: 'Special holiday pricing on selected items',
      discountType: 'percentage',
      discountValue: 15,
      startDate: nextWeek,
      endDate: nextMonth,
      active: false,
    },
  ];

  for (const promotionData of promotions) {
    try {
      const existingPromotion = await strapi.query('api::promotion.promotion').findOne({
        where: { title: promotionData.title },
      });

      if (!existingPromotion) {
        await strapi.query('api::promotion.promotion').create({
          data: promotionData,
        });
        console.log(`Created promotion: ${promotionData.title}`);
      } else {
        console.log(`Promotion already exists: ${promotionData.title}`);
      }
    } catch (error) {
      console.error(`Error creating promotion ${promotionData.title}:`, error);
    }
  }
}

async function seedStores(strapi) {
  console.log('Seeding stores...');
  
  const stores = [
    {
      name: 'Downtown Store',
      address: '123 Main Street, Downtown, City, State 12345',
      latitude: 40.7128,
      longitude: -74.0060,
      phone: '+1-555-0123',
      email: 'downtown@multistore.com',
      openingHours: {
        monday: { open: '08:00', close: '22:00' },
        tuesday: { open: '08:00', close: '22:00' },
        wednesday: { open: '08:00', close: '22:00' },
        thursday: { open: '08:00', close: '22:00' },
        friday: { open: '08:00', close: '23:00' },
        saturday: { open: '09:00', close: '23:00' },
        sunday: { open: '10:00', close: '21:00' },
      },
      isActive: true,
    },
    {
      name: 'Mall Location',
      address: '456 Shopping Mall, Mall District, City, State 12345',
      latitude: 40.7589,
      longitude: -73.9851,
      phone: '+1-555-0456',
      email: 'mall@multistore.com',
      openingHours: {
        monday: { open: '10:00', close: '21:00' },
        tuesday: { open: '10:00', close: '21:00' },
        wednesday: { open: '10:00', close: '21:00' },
        thursday: { open: '10:00', close: '21:00' },
        friday: { open: '10:00', close: '22:00' },
        saturday: { open: '10:00', close: '22:00' },
        sunday: { open: '11:00', close: '20:00' },
      },
      isActive: true,
    },
  ];

  for (const storeData of stores) {
    try {
      const existingStore = await strapi.query('api::store.store').findOne({
        where: { name: storeData.name },
      });

      if (!existingStore) {
        await strapi.query('api::store.store').create({
          data: storeData,
        });
        console.log(`Created store: ${storeData.name}`);
      } else {
        console.log(`Store already exists: ${storeData.name}`);
      }
    } catch (error) {
      console.error(`Error creating store ${storeData.name}:`, error);
    }
  }
}

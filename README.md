# Strapi CMS - Multi-Store E-commerce Content Backend

A comprehensive Strapi v5 CMS setup for managing content in a multi-store e-commerce system. This CMS provides content management capabilities for products, categories, banners, promotions, and stores, with webhook integration to sync data with the main backend.

## 🚀 Features

- **Content Types**: Product, Category, Banner, Promotion, Store, Store Inventory
- **Role-Based Access Control**: Super Admin, Content Editor, Store Manager roles
- **Webhook Integration**: Real-time sync with backend services
- **REST API**: Full REST API for all content types
- **PostgreSQL Support**: Production-ready database configuration
- **Docker Support**: Containerized deployment
- **Seed Data**: Pre-populated sample content

## 📋 Content Types

### Product
- Name, slug, description (rich text)
- Price, SKU, stock status
- Images, category relation
- Featured flag, attributes (JSON)
- Nutrition info (JSON), active status

### Category
- Name, slug, description
- Icon (media), active status
- Product relations

### Banner
- Title, image (required)
- Link (optional), active status

### Promotion
- Title, description
- Discount type (percentage/fixed)
- Discount value, date range
- Active status

### Store
- Name, address, coordinates
- Phone, email, opening hours (JSON)
- Active status

### Store Inventory
- Store ID, product ID
- Quantity available/reserved
- Reorder levels, price override
- Availability status

## 🔐 Roles & Permissions

### Super Admin
- Full access to all features
- User and role management
- System configuration

### Content Editor
- Full CRUD on all content types
- Media management
- Content publishing

### Store Manager
- Read access to all content
- Full management of store inventory
- Store-specific operations

## 🔗 Webhook Integration

The CMS sends webhooks to the main backend on content changes:

- **Product Updates**: `POST /webhooks/product-updated`
- **Inventory Updates**: `POST /webhooks/inventory-updated`
- **Promotion Updates**: `POST /webhooks/promotion-updated`

Webhook payload includes:
```json
{
  "event": "entry.create|entry.update|entry.delete",
  "data": { /* content data */ },
  "timestamp": "2024-01-01T00:00:00.000Z",
  "source": "strapi-cms"
}
```

## 🛠 Installation & Setup

### Prerequisites
- Node.js 18+ 
- PostgreSQL 15+
- Docker (optional)

### Local Development

1. **Clone and install dependencies**
   ```bash
   cd strapi-backend-multi-store
   npm install
   ```

2. **Environment setup**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

3. **Database setup**
   ```bash
   # Start PostgreSQL
   # Update DATABASE_* variables in .env
   ```

4. **Start development server**
   ```bash
   npm run develop
   ```

5. **Access admin panel**
   - URL: http://localhost:1337/admin
   - Create your first admin user

### Docker Deployment

1. **Environment setup**
   ```bash
   cp env.example .env
   # Update environment variables
   ```

2. **Start services**
   ```bash
   docker-compose up -d
   ```

3. **Access services**
   - Strapi: http://localhost:1337
   - Admin: http://localhost:1337/admin

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_CLIENT` | Database type | `postgres` |
| `DATABASE_HOST` | Database host | `localhost` |
| `DATABASE_PORT` | Database port | `5432` |
| `DATABASE_NAME` | Database name | `strapi` |
| `DATABASE_USERNAME` | Database user | `postgres` |
| `DATABASE_PASSWORD` | Database password | `postgres` |
| `BACKEND_WEBHOOK_URL` | Backend webhook URL | `http://localhost:3000` |
| `STRAPI_WEBHOOK_SECRET` | Webhook secret | Required |
| `SEED_DATA` | Enable seed data | `true` |

### Security Keys

Generate secure keys for production:
```bash
# JWT Secret
openssl rand -base64 32

# Admin JWT Secret  
openssl rand -base64 32

# API Token Salt
openssl rand -base64 32

# Transfer Token Salt
openssl rand -base64 32

# Encryption Key
openssl rand -base64 32
```

## 📊 API Usage

### Public Endpoints (No Authentication)
```bash
# Get all products
GET /api/products

# Get all categories
GET /api/categories

# Get all banners
GET /api/banners

# Get all promotions
GET /api/promotions

# Get all stores
GET /api/stores
```

### Authenticated Endpoints
```bash
# Create product (Content Editor)
POST /api/products
Authorization: Bearer <token>

# Update inventory (Store Manager)
PUT /api/store-inventories/:id
Authorization: Bearer <token>
```

### Query Parameters
```bash
# Filter active products
GET /api/products?filters[isActive][$eq]=true

# Get featured products
GET /api/products?filters[featured][$eq]=true

# Include relations
GET /api/products?populate=category,images

# Pagination
GET /api/products?pagination[page]=1&pagination[pageSize]=10
```

## 🌱 Seed Data

The system includes comprehensive seed data:

- **3 Categories**: Groceries, Electronics, Fashion
- **3 Products**: Organic Apples, Wireless Headphones, Cotton T-Shirt
- **3 Banners**: Welcome Sale, Free Delivery, New Arrivals
- **3 Promotions**: Black Friday, Free Shipping, Holiday Special
- **2 Stores**: Downtown Store, Mall Location

Seed data is automatically loaded in development mode.

## 🔄 Webhook Configuration

### Backend Integration

Update your backend to handle webhooks:

```javascript
// Example webhook handler
app.post('/webhooks/product-updated', (req, res) => {
  const { event, data, timestamp, source } = req.body;
  
  if (source === 'strapi-cms') {
    // Process product update
    console.log(`Product ${event}:`, data);
  }
  
  res.json({ success: true });
});
```

### Webhook Security

All webhooks include a secret header:
```javascript
const webhookSecret = req.headers['x-webhook-secret'];
if (webhookSecret !== process.env.STRAPI_WEBHOOK_SECRET) {
  return res.status(401).json({ error: 'Unauthorized' });
}
```

## 🚀 Production Deployment

### Environment Setup
1. Set `NODE_ENV=production`
2. Configure secure database credentials
3. Generate and set all security keys
4. Configure webhook URLs
5. Set up SSL certificates

### Database Migration
```bash
# Backup existing data
pg_dump strapi > backup.sql

# Run migrations
npm run build
npm run start
```

### Monitoring
- Monitor webhook delivery
- Set up logging for content changes
- Monitor database performance
- Set up health checks

## 📝 Development

### Adding New Content Types
1. Create schema in `src/api/{content-type}/content-types/{content-type}/schema.json`
2. Generate controller, service, and routes
3. Update permissions in bootstrap
4. Add webhook integration if needed

### Custom Controllers
```javascript
// src/api/product/controllers/product.js
module.exports = {
  async customAction(ctx) {
    // Custom logic here
    return { data: 'custom response' };
  }
};
```

### Custom Services
```javascript
// src/api/product/services/product.js
module.exports = {
  async customMethod(data) {
    // Custom business logic
    return processedData;
  }
};
```

## 🤝 Contributing

1. Follow Strapi best practices
2. Add tests for new features
3. Update documentation
4. Ensure webhook compatibility

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Support

- Strapi Documentation: https://docs.strapi.io
- Issues: Create GitHub issue
- Community: Strapi Discord

---

**Multi-Store E-commerce Team** - Built with ❤️ using Strapi v5
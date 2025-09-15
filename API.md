# Strapi CMS API Documentation

## Base URL
```
http://localhost:1337/api
```

## Authentication

### JWT Token
```bash
Authorization: Bearer <jwt_token>
```

### API Token
```bash
Authorization: Bearer <api_token>
```

## Content Types

### Products

#### Get All Products
```http
GET /api/products
```

**Query Parameters:**
- `filters[isActive][$eq]` - Filter active products
- `filters[featured][$eq]` - Filter featured products
- `filters[category][id][$eq]` - Filter by category
- `populate` - Include relations (category, images)
- `pagination[page]` - Page number
- `pagination[pageSize]` - Items per page
- `sort` - Sort field (name:asc, price:desc)

**Example:**
```bash
GET /api/products?filters[isActive][$eq]=true&populate=category,images&pagination[page]=1&pagination[pageSize]=10
```

#### Get Single Product
```http
GET /api/products/:id
```

#### Create Product (Authenticated)
```http
POST /api/products
Content-Type: application/json
Authorization: Bearer <token>

{
  "data": {
    "name": "Product Name",
    "slug": "product-slug",
    "description": "Product description",
    "price": 29.99,
    "sku": "PROD-001",
    "stockStatus": "in_stock",
    "category": 1,
    "featured": true,
    "attributes": {
      "size": "Medium",
      "color": "Blue"
    },
    "isActive": true
  }
}
```

#### Update Product (Authenticated)
```http
PUT /api/products/:id
Content-Type: application/json
Authorization: Bearer <token>

{
  "data": {
    "name": "Updated Product Name",
    "price": 39.99
  }
}
```

#### Delete Product (Authenticated)
```http
DELETE /api/products/:id
Authorization: Bearer <token>
```

### Categories

#### Get All Categories
```http
GET /api/categories
```

#### Get Single Category
```http
GET /api/categories/:id
```

#### Create Category (Authenticated)
```http
POST /api/categories
Content-Type: application/json
Authorization: Bearer <token>

{
  "data": {
    "name": "Category Name",
    "slug": "category-slug",
    "description": "Category description",
    "isActive": true
  }
}
```

### Banners

#### Get All Banners
```http
GET /api/banners
```

#### Get Active Banners
```bash
GET /api/banners?filters[isActive][$eq]=true
```

### Promotions

#### Get All Promotions
```http
GET /api/promotions
```

#### Get Active Promotions
```bash
GET /api/promotions?filters[active][$eq]=true&filters[startDate][$lte]=2024-01-01&filters[endDate][$gte]=2024-01-01
```

### Stores

#### Get All Stores
```http
GET /api/stores
```

#### Get Active Stores
```bash
GET /api/stores?filters[isActive][$eq]=true
```

### Store Inventory

#### Get All Store Inventories
```http
GET /api/store-inventories
```

#### Get Store Inventory by Store
```bash
GET /api/store-inventories?filters[storeId][$eq]=store-123
```

#### Update Store Inventory (Authenticated)
```http
PUT /api/store-inventories/:id
Content-Type: application/json
Authorization: Bearer <token>

{
  "data": {
    "quantityAvailable": 100,
    "reservedQuantity": 5,
    "isAvailable": true
  }
}
```

## Response Format

### Success Response
```json
{
  "data": {
    "id": 1,
    "attributes": {
      "name": "Product Name",
      "price": 29.99,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z",
      "publishedAt": "2024-01-01T00:00:00.000Z"
    }
  },
  "meta": {}
}
```

### Collection Response
```json
{
  "data": [
    {
      "id": 1,
      "attributes": {
        "name": "Product 1",
        "price": 29.99
      }
    },
    {
      "id": 2,
      "attributes": {
        "name": "Product 2",
        "price": 39.99
      }
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "pageCount": 1,
      "total": 2
    }
  }
}
```

### Error Response
```json
{
  "data": null,
  "error": {
    "status": 400,
    "name": "ValidationError",
    "message": "Invalid input data",
    "details": {
      "errors": [
        {
          "path": ["name"],
          "message": "name is required"
        }
      ]
    }
  }
}
```

## Filtering

### Basic Filters
```bash
# Equal
?filters[field][$eq]=value

# Not equal
?filters[field][$ne]=value

# Greater than
?filters[field][$gt]=value

# Greater than or equal
?filters[field][$gte]=value

# Less than
?filters[field][$lt]=value

# Less than or equal
?filters[field][$lte]=value

# Contains
?filters[field][$contains]=value

# Not contains
?filters[field][$notContains]=value

# In array
?filters[field][$in][0]=value1&filters[field][$in][1]=value2

# Not in array
?filters[field][$notIn][0]=value1&filters[field][$notIn][1]=value2

# Is null
?filters[field][$null]=true

# Is not null
?filters[field][$notNull]=true
```

### Complex Filters
```bash
# AND condition
?filters[$and][0][field1][$eq]=value1&filters[$and][1][field2][$eq]=value2

# OR condition
?filters[$or][0][field1][$eq]=value1&filters[$or][1][field2][$eq]=value2

# Nested relations
?filters[category][name][$eq]=Electronics
```

## Sorting

```bash
# Single field
?sort=name:asc
?sort=price:desc

# Multiple fields
?sort[0]=name:asc&sort[1]=price:desc
```

## Population (Relations)

```bash
# Single relation
?populate=category

# Multiple relations
?populate[0]=category&populate[1]=images

# Nested population
?populate=category.products

# Specific fields
?populate[category][fields][0]=name&populate[category][fields][1]=slug
```

## Pagination

```bash
# Basic pagination
?pagination[page]=1&pagination[pageSize]=10

# Start and limit
?pagination[start]=0&pagination[limit]=10
```

## Search

```bash
# Text search
?filters[$or][0][name][$contains]=search&filters[$or][1][description][$contains]=search
```

## Webhooks

### Webhook Payload
```json
{
  "event": "entry.create|entry.update|entry.delete",
  "data": {
    "id": 1,
    "attributes": {
      "name": "Product Name",
      "price": 29.99
    }
  },
  "timestamp": "2024-01-01T00:00:00.000Z",
  "source": "strapi-cms"
}
```

### Webhook Headers
```
Content-Type: application/json
X-Webhook-Secret: <secret>
User-Agent: Strapi-Webhook/1.0
```

## Rate Limiting

- **General API**: 120 requests per minute
- **Authentication**: 10 attempts per 15 minutes
- **Webhooks**: No rate limiting

## Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request - Invalid input data |
| 401 | Unauthorized - Invalid or missing token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 413 | Payload Too Large - Request too large |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error - Server error |

## Examples

### Get Featured Products with Categories
```bash
curl -X GET "http://localhost:1337/api/products?filters[featured][$eq]=true&populate=category,images" \
  -H "Content-Type: application/json"
```

### Create New Product
```bash
curl -X POST "http://localhost:1337/api/products" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "data": {
      "name": "New Product",
      "slug": "new-product",
      "price": 49.99,
      "sku": "NEW-001",
      "stockStatus": "in_stock",
      "isActive": true
    }
  }'
```

### Update Store Inventory
```bash
curl -X PUT "http://localhost:1337/api/store-inventories/1" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "data": {
      "quantityAvailable": 50,
      "reservedQuantity": 2
    }
  }'
```

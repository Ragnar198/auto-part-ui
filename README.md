# Silver Jewelry - B2C Progressive Web App

A Progressive Web Application for B2C silver jewelry ordering system with multi-language support and vendor integration.

## Features

- ✨ **Silver Jewelry Catalog**: Browse exquisite sterling silver jewelry with detailed specifications
- 🛒 **Order Management**: Place orders with customer details and quantity management
- 🏪 **Vendor Integration**: Connect customers with premium silver jewelry suppliers
- 📱 **Progressive Web App**: Installable app with offline capabilities
- 🌐 **Multi-Language Support**: English, Spanish, and Hindi translations
- 🎨 **Material Design**: Modern UI with elegant silver jewelry branding
- 💳 **Checkout System**: Complete order processing and payment workflow

## Tech Stack

- **Framework**: Angular 17
- **UI Library**: Angular Material
- **Styling**: SCSS with elegant silver jewelry theme
- **PWA**: Angular Service Worker
- **Internationalization**: Angular i18n
- **Data**: Silver jewelry products with detailed specifications

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── product-list/          # Silver jewelry catalog with filtering
│   │   ├── cart/                  # Shopping cart management
│   │   ├── checkout/              # Customer checkout process
│   │   ├── order/                 # Order placement and tracking
│   │   └── vendor-dashboard/      # Vendor order management
│   ├── services/
│   │   ├── product.service.ts     # Silver jewelry data management
│   │   ├── cart.service.ts        # Shopping cart service
│   │   ├── order.service.ts       # Order processing service
│   │   └── translation.service.ts # Multi-language support
│   ├── pipes/
│   │   └── translate.pipe.ts      # Translation pipe
│   ├── app.component.*            # Main app shell
│   ├── app.module.ts              # App module configuration
│   └── app-routing.module.ts      # Routing configuration
├── assets/                        # Static assets and images
├── locale/                        # Translation files
├── environments/                  # Environment configurations
└── manifest.json                  # PWA manifest
```

## HLI Silver Jewelry Categories

- **Necklaces**: Sterling silver chains, pendants, statement pieces
- **Earrings**: Studs, hoops, drop earrings, chandelier designs
- **Bracelets**: Tennis bracelets, bangles, charm bracelets
- **Rings**: Wedding bands, cocktail rings, stackable rings
- **Sets**: Matching necklace and earring combinations
- **Men's Jewelry**: Chains, rings, cufflinks, watches
- **Vintage Collection**: Antique-inspired and classic designs

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Angular CLI

### Installation

1. **Enable PowerShell Script Execution** (Windows only):
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Install Angular CLI** (if not already installed):
   ```bash
   npm install -g @angular/cli
   ```

### Development

1. **Start Development Server**:
   ```bash
   ng serve
   ```
   or
   ```bash
   npm start
   ```

2. **Open Browser**: Navigate to `http://localhost:4200`

### Building for Production

```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

## Hardcoded Data

The application currently uses hardcoded data for demonstration:

### Products
- Baby blankets, doilies, pot holders, handbags, etc.
- B2B and B2C product types
- Multiple vendors (Artisan Mary, Lace Masters Co., etc.)
- Pricing and stock information

### Sample Orders
- B2C retail orders
- B2B wholesale orders
- Different order statuses

## Features Detail

### Product Catalog
- Filter by B2B/B2C product types
- Product cards with images, pricing, and vendor info
- Stock availability and minimum quantity requirements

### Order System
- Customer information collection
- Quantity validation based on product type
- Order total calculation
- Shipping address collection

### Vendor Dashboard
- Vendor-specific order filtering
- Order status management
- Revenue and statistics tracking
- Order history table

### PWA Features
- Installable on mobile and desktop
- Offline functionality
- App-like experience
- Service worker caching

## API Integration Ready

The services are structured to easily integrate with REST APIs:

- `ProductService`: Ready for product API endpoints
- `OrderService`: Ready for order management APIs
- Environment configurations for different API URLs

## Customization

### Adding New Products
Edit `src/app/services/product.service.ts` and add products to the `products` array.

### Adding New Vendors
Products can be assigned to different vendors, and the vendor dashboard will automatically include them.

### Styling
- Global styles: `src/styles.scss`
- Component-specific styles: Individual component `.scss` files
- Material theme: Configured in `src/styles.scss`

## Browser Support

- Chrome (recommended for PWA features)
- Firefox
- Safari
- Edge

## Future Enhancements

- Real-time notifications
- Payment integration
- Inventory management
- Advanced reporting
- Multi-language support
- Image upload for products
- Customer order tracking

## License

This project is created for HLI (Harika Lace Industry).

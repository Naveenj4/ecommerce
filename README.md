# Premium Organic Products E-Commerce

A modern, production-ready e-commerce website for a premium organic products brand built with React, Vite, and Tailwind CSS.

## Features

### Frontend
- **React 19** with modern hooks and context API
- **Vite** for fast development and building
- **Tailwind CSS** for styling with a clean, organic design
- **Framer Motion** for smooth animations
- **React Router** for navigation

### Core Functionality
- **Product Catalog**: Browse and search organic products
- **Shopping Cart**: Add/remove items, update quantities
- **User Authentication**: Login/Register functionality
- **Product Details**: Detailed views with images and descriptions
- **Checkout Process**: Complete order flow with shipping info
- **Order Tracking**: Track order status and history
- **Wishlist**: Save favorite products
- **Admin Panel**: Manage products, orders, and users

### Design Elements
- **Responsive Design**: Mobile-first approach for all devices
- **Modern UI**: Clean, organic aesthetic with soft colors
- **Smooth Animations**: Subtle transitions and hover effects
- **Accessibility**: Proper semantic HTML and ARIA labels

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Framer Motion
- **State Management**: React Context API
- **Routing**: React Router
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── context/            # React context providers
├── services/           # API services
├── data/               # Mock data
├── admin/              # Admin panel components
└── assets/             # Static assets
```

## Key Components

- **CartContext**: Manages shopping cart state
- **AuthContext**: Handles user authentication
- **ProductCard**: Reusable product display component
- **Navbar**: Responsive navigation with cart count
- **ProtectedRoute**: Route protection for admin areas

## Available Pages

- **Home**: Hero section, categories, best sellers, testimonials
- **Products**: Filterable product listings
- **Product Details**: Detailed product view with options
- **Cart**: Shopping cart with item management
- **Checkout**: Order processing with shipping and payment
- **Order Success**: Confirmation page after order
- **User Profile**: Account management and order history
- **Wishlist**: Saved products
- **Offers**: Current promotions and discounts
- **Track Order**: Order status tracking
- **Admin Panel**: Product and order management

## Mock API

The application uses a mock API service for demonstration purposes. In a real-world application, this would connect to a backend API with:
- User authentication and authorization
- Product management
- Order processing
- Payment integration
- Inventory management

## Responsive Design

The website is fully responsive and works on:
- Mobile devices (320px and up)
- Tablets (768px and up)
- Desktops (1024px and up)

## Performance

- Code splitting for faster initial load
- Lazy loading of images
- Optimized bundle size
- Efficient state management

## Browser Support

- Modern browsers with ES6+ support
- Chrome, Firefox, Safari, Edge (latest versions)

## Development

For development, run:
```bash
npm run dev
```

For production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## Future Enhancements

- Integration with real backend API
- Payment gateway integration (Razorpay, Stripe, PayPal)
- Real-time notifications
- Advanced search and filtering
- Product reviews and ratings
- Newsletter subscription
- Multi-language support

## License

This project is for demonstration purposes only.
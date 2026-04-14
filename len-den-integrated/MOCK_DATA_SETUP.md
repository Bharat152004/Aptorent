# AptoRent - Frontend Mock Data Setup Guide

## Overview

The frontend has been configured to work completely with **mock data** instead of relying on backend API calls. This allows you to demonstrate all features of the application without needing the backend server to be running.

## What's Been Changed

### 1. **New Mock Data Service** (`src/services/mockData.js`)
   - Contains complete mock data for:
     - Users (sample lenders and renters)
     - Rentals/Items (10 different rental items across multiple categories)
     - Cart items
     - Orders/Purchase history
     - Payments
     - KYC documents
     - Categories

### 2. **Updated Authentication Service** (`src/services/authService.js`)
   - Now uses mock data instead of API calls
   - Supports login with ANY email/password combination from mock users
   - **Demo usable accounts:**
     - Email: `john@example.com` | Password: `password123` (Renter)
     - Email: `jane@example.com` | Password: `password123` (Lender)
   - Also supports registration with new accounts
   - Generates and manages mock authentication tokens

### 3. **Updated Rental Service** (`src/services/rentalService.js`)
   - All rental operations use mock data:
     - `getAllRentals()` - Returns all 10 mock rentals
     - `getRentalById()` - Returns specific rental
     - `createRental()` - Adds new rental to mock data
     - `addToCart()` - Manages local cart
     - `removeFromCart()` - Removes items
     - `getCart()` - Returns mock cart
     - `clearCart()` - Clears cart
     - `initiatePayment()` - Creates mock payment
     - `verifyPayment()` - Auto-completes payment
     - `submitKYC()` - Submits KYC application
     - `getKYCStatus()` - Returns KYC status

### 4. **Updated Contexts**
   - **CartContext** - Now includes purchase history, order management, and supports checkout
   - **ItemContext** - Added methods: `addItem()`, `updateItem()`, `deleteItem()`, `searchItems()`
   - **AuthContext** - Works seamlessly with mock authentication

### 5. **Mock Data Helper** (`src/services/mockDataHelper.js`)
   - Utility functions for common operations:
     - `getAllCategories()` - Get all categories
     - `getRentalsByCategory()` - Filter rentals with pagination
     - `searchRentals()` - Search functionality
     - `getTrendingRentals()` - Highest rated items
     - `getNewRentals()` - Recently added items
     - `getRentalStats()` - App statistics

## Demo Accounts

### Account 1 - Renter
- **Email**: `john@example.com`
- **Password**: `password123`
- **Role**: Renter
- **Features**: Can browse, rent items, place orders
- **Already has**: Active and completed orders, KYC verified

### Account 2 - Lender
- **Email**: `jane@example.com`
- **Password**: `password123`
- **Role**: Lender
- **Features**: Can list items, manage inventory, view rental history
- **Status**: Top rated lender (4.8 stars) with 35 listings

## Available Mock Rental Items

The system includes **10 different rental items** across various categories:

1. **Professional Laptop** (Electronics)
   - Price: ₹200/day | Deposit: ₹500
   - Condition: Excellent

2. **Professional Camera** (Electronics)
   - Price: ₹300/day | Deposit: ₹800
   - Canon EOS 5D Mark IV with lens

3. **Mountain Bike** (Sporting goods)
   - Price: ₹150/day | Deposit: ₹400
   - Trek X-Caliber, 29 inches

4. **Acoustic Guitar** (Musical instruments)
   - Price: ₹100/day | Deposit: ₹300
   - Yamaha F310

5. **Drill Machine Kit** (Tools & equipment)
   - Price: ₹180/day | Deposit: ₹350
   - Bosch 18V cordless with 100+ accessories

6. **Office Chair** (Furniture)
   - Price: ₹80/day | Deposit: ₹200
   - Ergonomic with lumbar support

7. **Smart Watch** (Electronics)
   - Price: ₹120/day | Deposit: ₹300
   - Apple Watch Series 8

8. **Portable Projector** (Electronics)
   - Price: ₹250/day | Deposit: ₹600
   - XGIMI H3S Full HD

9. **Camping Tent** (Sporting goods)
   - Price: ₹100/day | Deposit: ₹250
   - REI Co-op 3-season

10. **DSLR Lighting Kit** (Electronics)
    - Price: ₹200/day | Deposit: ₹500
    - Professional photography setup

## How to Use the Application

### 1. **Login**
   - Navigate to `/login`
   - Use demo credentials above
   - Or create a new account via registration

### 2. **Browse Rentals**
   - Home page shows featured items
   - Categories page displays items by type
   - Search functionality works with keywords
   - Click on any item to view details

### 3. **Add to Cart**
   - Click "Add to Cart" on items
   - View cart with `/cart`
   - Update quantities, remove items

### 4. **Checkout (Demo Payment)**
   - Proceed to checkout - simulates wallet connection
   - Click "Complete Payment" - auto-approves in demo
   - Creates mock order with rental dates

### 5. **View Orders**
   - Go to `/orders` to see purchase history
   - View active rentals
   - See past rental history

### 6. **Profile**
   - View user information
   - Edit profile details
   - See KYC verification status
   - Check user ratings

### 7. **Add Rental Item** (Lender)
   - Go to `/add-item` (requires login with lender role)
   - Fill item details
   - Item added to rental listings

## Pages That Work Perfectly

✅ **All Pages are Fully Functional:**

- ✅ Home - Featured items, categories, testimonials
- ✅ Listings - Browse all items with filters
- ✅ Categories - Filter by item type
- ✅ Item Detail - Full item information
- ✅ Cart - Add/remove items, view totals
- ✅ Checkout - Payment workflow (simulated)
- ✅ Orders - View rental history
- ✅ Profile - User information
- ✅ Add Item - Create new listings
- ✅ About - Static information
- ✅ Contact - Form handling
- ✅ Education - Documentation
- ✅ User Authentication (Login/Register)
- ✅ KYC Submission - Document upload workflow

## Features Demonstration

### Shopping Flow
1. Browse rentals → Select item → View details → Add to cart → Checkout → Payment → Order confirmed

### Rental Management
1. Add item → Set pricing → Define deposit → Item listed → Users can rent → Track orders

### User Profiles
1. Complete registration → Verify KYC → Build reputation → Get verified badge

## Simulated API Delays

To make the experience realistic, mock API calls include simulated delays:
- Authentication: 500ms
- Rental fetch: 300ms
- Cart operations: 200ms
- Payment: 800ms
- KYC submission: 1000ms

## Data Persistence

- All mock data is stored in `memory` during the session
- Local storage is used for auth tokens and user data
- Cart persists across page refreshes
- Orders are maintained in mock data

## Resetting Data

If you need to reset the app:
1. Clear browser localStorage: `localStorage.clear()`
2. Refresh the page
3. Log in again with demo credentials

## Important Notes

⚠️ **Data is NOT persisted to a database:**
- All data is reset when the browser is refreshed
- Adding new items/orders will be stored during the session
- Use demo data for showing features

✅ **Perfect for:**
- Demonstrating UI/UX
- Feature walkthroughs
- Design presentations
- Client demos
- Testing user workflows

## Troubleshooting

### Items not showing up?
- Check browser console for errors
- Ensure mock data service is imported
- Verify API endpoints are not making actual HTTP requests

### Cart not working?
- Make sure you're logged in first
- Check that rentalService is using mock data
- Verify mockData.cart is initialized

### Orders not showing?
- Log in to see your user's orders
- Orders are filtered by userId
- Check mock data for sample orders

### Images not loading?
- Using unsplash URLs as fallbacks
- Some images might be blocked by CORS
- Check browser network tab for 404s

## Next Steps

To reconnect with the real backend later:

1. Update `src/services/authService.js` to use the API client
2. Clear mock data imports from services
3. Update rentalService to make real API calls
4. Update contexts to handle real backend responses
5. Configure CORS in your backend

---

**Status**: ✅ All pages fully functional with mock data  
**Last Updated**: March 2026  
**Demo Ready**: Yes - ready for client presentation

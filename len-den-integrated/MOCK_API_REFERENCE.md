# Mock API Endpoint Reference

This document outlines all the mocked API endpoints and their behavior with mock data.

## Authentication Endpoints

### POST `/auth/login`
**Original Backend**: Authenticates user with email/password
**Mock Implementation**: Returns mock user from mockData.users
**Response Structure**:
```javascript
{
  success: true,
  token: "mock_token_123456789",
  user: { id, name, email, role, kyc, ratings, trustScore, data }
}
```
**Demo Credentials**:
- john@example.com / password123 (Renter)
- jane@example.com / password123 (Lender)
- Any email/password combination works!

### POST `/auth/register`
**Original Backend**: Creates new user account
**Mock Implementation**: Adds new user to mockData.users
**Request**:
```javascript
{
  name, email, username, password, address, role
}
```
**Response**:
```javascript
{
  success: true,
  token: "mock_token_...",
  user: { ...newUserObject }
}
```

### GET `/auth/me`
**Original Backend**: Returns current authenticated user
**Mock Implementation**: Returns user from localStorage
**Response**: User object with full details

### PUT `/auth/profile`
**Original Backend**: Updates user profile
**Mock Implementation**: Merges new data with existing user in localStorage
**Response**:
```javascript
{
  success: true,
  user: { ...updatedUser },
  message: "Profile updated successfully"
}
```

### POST `/auth/forgot-password`
**Original Backend**: Initiates password reset
**Mock Implementation**: Generates mock reset token
**Response**:
```javascript
{
  success: true,
  message: "Password reset link has been sent to your email",
  resetToken: "reset_token_..."
}
```

### POST `/auth/reset-password`
**Original Backend**: Resets password with token
**Mock Implementation**: Accepts any token, marks as successful
**Response**:
```javascript
{
  success: true,
  message: "Password has been reset successfully",
  redirectTo: "/login"
}
```

## Rental/Item Endpoints

### GET `/rentals`
**Original Backend**: Fetches all rentals
**Mock Implementation**: Returns mockData.rentals array
**Response**:
```javascript
{
  success: true,
  rentals: [ ...10 mock rentals ],
  count: 10
}
```
**Simulated Delay**: 300ms

### GET `/rentals/:id`
**Original Backend**: Fetches specific rental
**Mock Implementation**: Finds rental by id or _id in mockData.rentals
**Response**:
```javascript
{
  success: true,
  rental: { ...selectedRental }
}
```
**Error**: Throws if rental not found

### POST `/rentals`
**Original Backend**: Creates new rental listing
**Mock Implementation**: Adds new item to mockData.rentals
**Request**:
```javascript
{
  name, description, price, deposit, category, condition, location, availableQuantity, images
}
```
**Response**:
```javascript
{
  success: true,
  rental: { ...newRental },
  message: "Rental created successfully"
}
```
**Requires**: Authentication token

### PUT `/rentals/:id`
**Original Backend**: Updates rental
**Mock Implementation**: Finds and updates in mockData.rentals
**Response**:
```javascript
{
  success: true,
  rental: { ...updatedRental },
  message: "Rental updated successfully"
}
```

### DELETE `/rentals/:id`
**Original Backend**: Deletes rental
**Mock Implementation**: Removes from mockData.rentals
**Response**:
```javascript
{
  success: true,
  message: "Rental deleted successfully"
}
```

## Cart Endpoints

### GET `/cart`
**Original Backend**: Fetches user's cart
**Mock Implementation**: Returns mockData.cart array
**Response**:
```javascript
{
  success: true,
  items: [ ...cartItems ],
  count: 3
}
```
**Returns Empty Array**: If user not authenticated

### POST `/cart/add`
**Original Backend**: Adds item to cart
**Mock Implementation**: Adds to mockData.cart array
**Request**:
```javascript
{
  rentalId: "1"
}
```
**Response**:
```javascript
{
  success: true,
  cartItem: { id, rental, quantity, addedAt },
  message: "Item added to cart",
  cartCount: 4
}
```
**Error**: "Item already in cart" if duplicate

### DELETE `/cart/remove/:rentalId`
**Original Backend**: Removes item from cart
**Mock Implementation**: Removes from mockData.cart
**Response**:
```javascript
{
  success: true,
  message: "Item removed from cart",
  cartCount: 3
}
```

### DELETE `/cart/clear`
**Original Backend**: Clears entire cart
**Mock Implementation**: Empties mockData.cart
**Response**:
```javascript
{
  success: true,
  message: "Cart cleared",
  items: []
}
```

## Payment Endpoints

### POST `/payments/initiate`
**Original Backend**: Initiates payment transaction
**Mock Implementation**: Creates payment object in mockData.payments
**Request**:
```javascript
{
  orderId, userId, amount, currency, walletAddress, items
}
```
**Response**:
```javascript
{
  success: true,
  payment: { ...paymentObject },
  paymentId: "pay_123456789",
  transactionHash: "0xabc123...",
  message: "Payment initiated successfully"
}
```
**Simulated Delay**: 800ms

### POST `/payments/verify`
**Original Backend**: Verifies payment completion
**Mock Implementation**: Marks payment as completed
**Request**:
```javascript
{
  paymentId: "pay_123456789"
}
```
**Response**:
```javascript
{
  success: true,
  payment: { ...payment, status: "completed" },
  message: "Payment verified successfully"
}
```
**Simulated Delay**: 500ms

## KYC Endpoints

### POST `/kyc/submit`
**Original Backend**: Submits KYC documents
**Mock Implementation**: Creates KYC record in mockData.kycDocuments
**Request**:
```javascript
{
  documentType: "Passport",
  documentNumber: "ID123456",
  documentFile: File
}
```
**Response**:
```javascript
{
  success: true,
  kycDocument: { ...document, status: "pending" },
  message: "KYC submitted successfully. It will be verified within 24 hours."
}
```
**Simulated Delay**: 1000ms

### GET `/kyc/status`
**Original Backend**: Gets user's KYC verification status
**Mock Implementation**: Returns KYC status from user object
**Response**:
```javascript
{
  success: true,
  status: "verified" | "pending" | "not_submitted",
  kyc: { ...kycData }
}
```

## Data Structure Examples

### Rental/Item Object
```javascript
{
  id: "1",
  _id: "1",
  name: "Professional Laptop",
  description: "High-performance Dell XPS 15 laptop...",
  price: 500,
  rentAmount: 200,
  deposit: 500,
  category: "Electronics",
  condition: "excellent",
  location: "New Delhi",
  availableQuantity: 5,
  userId: "2",
  userName: "Jane Smith",
  userRating: 4.8,
  images: ["url1", "url2"],
  specifications: { processor: "Intel i7", ram: "16GB" },
  reviews: [{ user: "name", rating: 5, comment: "Good" }],
  createdAt: Date,
  updatedAt: Date
}
```

### User Object
```javascript
{
  id: "1",
  _id: "1",
  name: "John Doe",
  email: "john@example.com",
  username: "johndoe",
  role: "renter",
  address: "123 Main St",
  walletAddress: "0x1234...",
  memberSince: "2022",
  kyc: {
    verified: true,
    status: "verified",
    idNumber: "ID123456",
    idType: "Passport"
  },
  ratings: {
    average: 4.5,
    count: 28,
    distribution: [...]
  },
  trustScore: 85,
  data: {
    listings: 12,
    transactions: 45,
    bookings: 38,
    favorites: 15
  }
}
```

### Order Object
```javascript
{
  id: "order_1234567890",
  _id: "order_1234567890",
  userId: "1",
  items: [
    {
      id: "1",
      name: "Professional Laptop",
      quantity: 1,
      price: 200,
      category: "Electronics"
    }
  ],
  status: "active", // "active", "completed", "cancelled"
  totalAmount: 200,
  deposit: 500,
  rentalStartDate: Date,
  rentalEndDate: Date,
  createdAt: Date,
  returnDate: null,
  walletAddress: "0x..."
}
```

## Error Handling

Mock services throw errors in these cases:

1. **Not Authenticated**: "User must be authenticated to..."
2. **Invalid Input**: "Invalid item: missing rental ID"
3. **Not Found**: "Rental not found", "Order not found"
4. **Duplicate**: "Item already in cart"
5. **Invalid Token**: "Invalid reset token"

## Testing the Mock API

### Quick Test Scripts

```javascript
// Test authentication
import { authService } from './services/authService';

// Login
const result = await authService.login('john@example.com', 'password123');
console.log('Login result:', result);

// Test rentals
import { rentalService } from './services/rentalService';

// Get all rentals
const rentals = await rentalService.getAllRentals();
console.log('All rentals:', rentals);

// Get specific rental
const rental = await rentalService.getRentalById('1');
console.log('Specific rental:', rental);

// Test cart
const added = await rentalService.addToCart('1');
console.log('Added to cart:', added);

// Get cart
const cart = await rentalService.getCart();
console.log('Cart items:', cart);
```

## Switching Back to Real Backend

To reconnect to the real backend:

1. **In authService.js**: Replace mock implementation with API calls
2. **In rentalService.js**: Use `api.get()`, `api.post()` instead of mock returns
3. **Update response handling**: Real API might have different response structures
4. **Handle errors properly**: Real API errors might differ
5. **Configure CORS**: Ensure backend allows frontend origin

## Notes

- ✅ All mock data is in-memory (not persisted to database)
- ✅ Simulated API delays make UX feel realistic
- ✅ Mock data resets on page refresh
- ✅ localStorage persists auth tokens within session
- ✅ All error handling follows REST conventions
- ✅ Mock data includes realistic sample data for all scenarios

---

**Last Updated**: March 2026  
**Status**: ✅ Complete Mock API Implementation

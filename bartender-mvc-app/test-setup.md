# Test Setup Guide

## Quick Test Commands

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Check if server is running:**
   ```bash
   curl http://localhost:3000
   ```

3. **Test TypeScript compilation:**
   ```bash
   npx tsc --noEmit
   ```

4. **Test build process:**
   ```bash
   npm run build
   ```

## Expected Behavior

### Homepage (http://localhost:3000)
- Should display "Bartender Application" header
- Two main buttons: "View Cocktail Menu" and "View Order Queue"
- Features section explaining the application

### Customer Menu (http://localhost:3000/customer/menu)
- Should display list of 5 sample cocktails
- Each cocktail shows name, description, ingredients, and price
- "Order Now" button opens order form modal
- Form validation for customer name and quantity

### Bartender Orders (http://localhost:3000/bartender/orders)
- Initially shows "No Pending Orders" message
- After placing orders from customer view, shows order queue
- Status update buttons: Preparing, Ready, Completed
- Auto-refresh every 30 seconds

## Database Verification

The application automatically creates:
- `database.db` file in the root directory
- `cocktails` table with 5 sample cocktails
- `cocktailOrders` table for storing orders

## API Endpoints Test

1. **Get all cocktails:**
   ```bash
   curl http://localhost:3000/api/cocktails
   ```

2. **Create an order:**
   ```bash
   curl -X POST http://localhost:3000/api/orders \
     -H "Content-Type: application/json" \
     -d '{"cocktailId": 1, "customerName": "Test Customer", "orderQuantity": 2}'
   ```

3. **Get pending orders:**
   ```bash
   curl http://localhost:3000/api/orders/pending
   ```

## Troubleshooting

- If you get database errors, delete `database.db` and restart the server
- If TypeScript errors occur, run `npx tsc --noEmit` to see specific issues
- Make sure all dependencies are installed with `npm install`

# Bartender MVC Application

This is a Next.js application that implements the Model-View-Controller (MVC) pattern for a bartender ordering system. The application allows customers to view cocktail menus and place orders, while bartenders can manage the order queue.

## Features

- **Customer Interface**: Browse cocktail menu and place orders
- **Bartender Interface**: View and manage pending orders
- **MVC Architecture**: Clean separation of concerns with models, views, and controllers
- **SQLite Database**: Persistent data storage for cocktails and orders
- **TypeScript**: Full type safety and better development experience
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Updates**: Order queue refreshes automatically

## Project Structure

```
bartender-mvc-app/
├── src/
│   ├── types/
│   │   └── index.ts                    # TypeScript interfaces and types
│   ├── models/
│   │   └── cocktailModel.ts            # Data layer for cocktail operations
│   ├── controllers/
│   │   └── cocktailController.ts       # Business logic layer
│   ├── pages/
│   │   ├── _app.tsx                    # Next.js app wrapper
│   │   ├── index.tsx                   # Homepage view
│   │   ├── customer/
│   │   │   └── menu.tsx                # Customer menu view
│   │   ├── bartender/
│   │   │   └── orders.tsx              # Bartender orders view
│   │   └── api/
│   │       ├── cocktails.ts             # Cocktails API endpoint
│   │       ├── orders.ts                # Orders API endpoint
│   │       └── orders/
│   │           ├── pending.ts           # Pending orders API endpoint
│   │           └── status.ts            # Order status update API endpoint
│   └── styles/
│       └── globals.css                 # Global CSS styles
├── package.json                         # Project dependencies
├── tsconfig.json                        # TypeScript configuration
└── README.md                            # Project documentation
```

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Database**: SQLite with better-sqlite3
- **Styling**: CSS-in-JS with styled-jsx
- **Architecture**: MVC pattern implementation

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd bartender-mvc-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Customer Flow
1. Navigate to the homepage
2. Click "View Cocktail Menu"
3. Browse available cocktails
4. Click "Order Now" on desired cocktail
5. Fill out order form with name, quantity, and special instructions
6. Submit order

### Bartender Flow
1. Navigate to the homepage
2. Click "View Order Queue"
3. View all pending orders
4. Update order status using the action buttons:
   - **Mark as Preparing**: Order is being made
   - **Mark as Ready**: Order is ready for pickup
   - **Mark as Completed**: Order has been delivered

## API Endpoints

### Cocktails
- `GET /api/cocktails` - Get all available cocktails
- `GET /api/cocktails?cocktailId={id}` - Get specific cocktail by ID

### Orders
- `POST /api/orders` - Create new cocktail order
- `GET /api/orders/pending` - Get all pending orders for bartender
- `POST /api/orders/status` - Update order status

## Database Schema

### Cocktails Table
```sql
CREATE TABLE cocktails (
  cocktailId INTEGER PRIMARY KEY AUTOINCREMENT,
  cocktailName TEXT NOT NULL,
  cocktailDescription TEXT,
  cocktailPrice REAL NOT NULL,
  cocktailIngredients TEXT,
  isAvailable INTEGER DEFAULT 1
)
```

### Orders Table
```sql
CREATE TABLE cocktailOrders (
  orderId INTEGER PRIMARY KEY AUTOINCREMENT,
  cocktailId INTEGER,
  customerName TEXT NOT NULL,
  orderQuantity INTEGER NOT NULL,
  orderStatus TEXT DEFAULT 'pending',
  orderTimestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  specialInstructions TEXT,
  FOREIGN KEY (cocktailId) REFERENCES cocktails (cocktailId)
)
```

## MVC Implementation

### Model Layer (`cocktailModel.ts`)
- Handles all database operations
- Manages cocktail and order data
- Provides data access methods

### Controller Layer (`cocktailController.ts`)
- Processes HTTP requests
- Validates input data
- Coordinates between model and view
- Returns appropriate responses

### View Layer (React Components)
- **Homepage**: Entry point with role selection
- **Customer Menu**: Cocktail browsing and ordering
- **Bartender Orders**: Order management interface

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### TypeScript Configuration
The project uses strict TypeScript configuration with:
- Strict mode enabled
- ES2017 target
- Next.js specific configurations
- Path aliases for clean imports

## Sample Data

The application automatically populates the database with sample cocktails:
- Mojito ($12.50)
- Old Fashioned ($14.00)
- Margarita ($13.75)
- Cosmopolitan ($13.25)
- Manhattan ($15.50)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or support, please open an issue in the repository.

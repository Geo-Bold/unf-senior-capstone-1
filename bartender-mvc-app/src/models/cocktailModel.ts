// This is the model layer that handles all data operations for cocktails
import Database from 'better-sqlite3';
import path from 'path';
import { Cocktail, CreateOrderRequest, DatabaseResult, OrderWithCocktailDetails } from '../types';

class CocktailModel {
  private database: Database.Database;

  constructor() {
    // Initialize database connection
    const databasePath = path.join(process.cwd(), 'database.db');
    this.database = new Database(databasePath);
    
    // Create tables if they don't exist
    this.initializeTables();
  }

  // Create necessary database tables
  private initializeTables(): void {
    // Create cocktails table for menu items
    const createCocktailsTable = `
      CREATE TABLE IF NOT EXISTS cocktails (
        cocktailId INTEGER PRIMARY KEY AUTOINCREMENT,
        cocktailName TEXT NOT NULL,
        cocktailDescription TEXT,
        cocktailPrice REAL NOT NULL,
        cocktailIngredients TEXT,
        isAvailable INTEGER DEFAULT 1
      )
    `;

    // Create orders table for customer orders
    const createOrdersTable = `
      CREATE TABLE IF NOT EXISTS cocktailOrders (
        orderId INTEGER PRIMARY KEY AUTOINCREMENT,
        cocktailId INTEGER,
        customerName TEXT NOT NULL,
        orderQuantity INTEGER NOT NULL,
        orderStatus TEXT DEFAULT 'pending',
        orderTimestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        specialInstructions TEXT,
        FOREIGN KEY (cocktailId) REFERENCES cocktails (cocktailId)
      )
    `;

    // Execute table creation queries
    this.database.exec(createCocktailsTable);
    this.database.exec(createOrdersTable);

    // Insert sample cocktail data if tables are empty
    this.insertSampleCocktails();
  }

  // Add sample cocktail data to the menu
  private insertSampleCocktails(): void {
    const checkCocktailsQuery = this.database.prepare('SELECT COUNT(*) as count FROM cocktails');
    const cocktailCount = checkCocktailsQuery.get() as { count: number };

    // Only insert sample data if table is empty
    if (cocktailCount.count === 0) {
      const sampleCocktails: Omit<Cocktail, 'cocktailId' | 'isAvailable'>[] = [
        {
          cocktailName: 'mojito',
          cocktailDescription: 'Refreshing mint and lime cocktail with white rum',
          cocktailPrice: 12.50,
          cocktailIngredients: 'White rum, mint leaves, lime juice, sugar, soda water'
        },
        {
          cocktailName: 'old fashioned',
          cocktailDescription: 'Classic whiskey cocktail with bitters and sugar',
          cocktailPrice: 14.00,
          cocktailIngredients: 'Bourbon whiskey, sugar cube, angostura bitters, orange peel'
        },
        {
          cocktailName: 'margarita',
          cocktailDescription: 'Tangy tequila cocktail with lime and salt rim',
          cocktailPrice: 13.75,
          cocktailIngredients: 'Tequila, triple sec, lime juice, salt rim'
        },
        {
          cocktailName: 'cosmopolitan',
          cocktailDescription: 'Sophisticated vodka cocktail with cranberry and lime',
          cocktailPrice: 13.25,
          cocktailIngredients: 'Vodka, triple sec, cranberry juice, lime juice'
        },
        {
          cocktailName: 'manhattan',
          cocktailDescription: 'Elegant whiskey cocktail with sweet vermouth',
          cocktailPrice: 15.50,
          cocktailIngredients: 'Rye whiskey, sweet vermouth, angostura bitters, cherry garnish'
        }
      ];

      // Prepare insert statement for efficiency
      const insertCocktailStatement = this.database.prepare(`
        INSERT INTO cocktails (cocktailName, cocktailDescription, cocktailPrice, cocktailIngredients)
        VALUES (?, ?, ?, ?)
      `);

      // Insert each sample cocktail
      sampleCocktails.forEach(cocktail => {
        insertCocktailStatement.run(
          cocktail.cocktailName,
          cocktail.cocktailDescription,
          cocktail.cocktailPrice,
          cocktail.cocktailIngredients
        );
      });
    }
  }

  // Retrieve all available cocktails for the menu
  public getAllCocktails(): Cocktail[] {
    try {
      const getCocktailsQuery = this.database.prepare(`
        SELECT * FROM cocktails WHERE isAvailable = 1 ORDER BY cocktailName
      `);
      return getCocktailsQuery.all() as Cocktail[];
    } catch (error) {
      console.error('Error retrieving cocktails:', error);
      return [];
    }
  }

  // Get a specific cocktail by its id
  public getCocktailById(cocktailId: number): Cocktail | null {
    try {
      const getCocktailQuery = this.database.prepare(`
        SELECT * FROM cocktails WHERE cocktailId = ? AND isAvailable = 1
      `);
      return getCocktailQuery.get(cocktailId) as Cocktail | null;
    } catch (error) {
      console.error('Error retrieving cocktail by id:', error);
      return null;
    }
  }

  // Create a new cocktail order
  public createCocktailOrder(orderData: CreateOrderRequest): DatabaseResult {
    try {
      const insertOrderStatement = this.database.prepare(`
        INSERT INTO cocktailOrders (cocktailId, customerName, orderQuantity, specialInstructions)
        VALUES (?, ?, ?, ?)
      `);

      const result = insertOrderStatement.run(
        orderData.cocktailId,
        orderData.customerName,
        orderData.orderQuantity,
        orderData.specialInstructions || ''
      );

      return { success: true, orderId: result.lastInsertRowid as number };
    } catch (error) {
      console.error('Error creating cocktail order:', error);
      return { success: false, error: (error as Error).message };
    }
  }

  // Retrieve all pending cocktail orders for bartender view
  public getAllPendingOrders(): OrderWithCocktailDetails[] {
    try {
      const getOrdersQuery = this.database.prepare(`
        SELECT 
          co.orderId,
          co.cocktailId,
          co.customerName,
          co.orderQuantity,
          co.orderStatus,
          co.orderTimestamp,
          co.specialInstructions,
          c.cocktailName,
          c.cocktailPrice,
          c.cocktailDescription
        FROM cocktailOrders co
        JOIN cocktails c ON co.cocktailId = c.cocktailId
        WHERE co.orderStatus = 'pending'
        ORDER BY co.orderTimestamp ASC
      `);
      return getOrdersQuery.all() as OrderWithCocktailDetails[];
    } catch (error) {
      console.error('Error retrieving pending orders:', error);
      return [];
    }
  }

  // Update order status (for bartender to mark as prepared)
  public updateOrderStatus(orderId: number, newStatus: string): DatabaseResult {
    try {
      const updateOrderStatement = this.database.prepare(`
        UPDATE cocktailOrders SET orderStatus = ? WHERE orderId = ?
      `);

      const result = updateOrderStatement.run(newStatus, orderId);
      return { success: result.changes > 0 };
    } catch (error) {
      console.error('Error updating order status:', error);
      return { success: false, error: (error as Error).message };
    }
  }

  // Close database connection when done
  public closeConnection(): void {
    this.database.close();
  }
}

export default CocktailModel;
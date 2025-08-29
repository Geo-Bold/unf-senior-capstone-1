// API endpoint to handle cocktail menu requests
import { NextApiRequest, NextApiResponse } from 'next';
import CocktailController from '../../controllers/cocktailController';

// Create controller instance
const cocktailController = new CocktailController();

export default async function handler(request: NextApiRequest, response: NextApiResponse) {
  // Set CORS headers for API requests
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS request
  if (request.method === 'OPTIONS') {
    response.status(200).end();
    return;
  }

  try {
    // Handle different HTTP methods
    switch (request.method) {
      case 'GET':
        // Check if specific cocktail ID is requested
        if (request.query.cocktailId) {
          await cocktailController.handleGetCocktailById(request, response);
        } else {
          // Get all cocktails for menu display
          await cocktailController.handleGetAllCocktails(request, response);
        }
        break;

      default:
        // Method not allowed
        response.status(405).json({
          success: false,
          message: 'Method not allowed'
        });
        break;
    }
  } catch (error) {
    console.error('API error in cocktails endpoint:', error);
    response.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
}

// This is the controller layer that handles user requests and coordinates between model and view
import { NextApiRequest, NextApiResponse } from 'next';
import CocktailModel from '../models/cocktailModel';
import { ApiResponse, CreateOrderRequest, UpdateOrderStatusRequest } from '../types';

class CocktailController {
  private cocktailModel: CocktailModel;

  constructor() {
    // Initialize the cocktail model for data operations
    this.cocktailModel = new CocktailModel();
  }

  // Handle request to get all cocktails for menu display
  public async handleGetAllCocktails(request: NextApiRequest, response: NextApiResponse<ApiResponse>): Promise<void> {
    try {
      // Call model to retrieve cocktail data
      const cocktailList = this.cocktailModel.getAllCocktails();
      
      // Return cocktail data as JSON response
      response.status(200).json({
        success: true,
        data: cocktailList,
        message: 'Cocktails retrieved successfully'
      });
    } catch (error) {
      // Handle any errors that occur during retrieval
      console.error('Controller error getting cocktails:', error);
      response.status(500).json({
        success: false,
        message: 'Failed to retrieve cocktails'
      });
    }
  }

  // Handle request to get specific cocktail details
  public async handleGetCocktailById(request: NextApiRequest, response: NextApiResponse<ApiResponse>): Promise<void> {
    try {
      const { cocktailId } = request.query;

      // Validate that cocktail id is provided
      if (!cocktailId) {
        response.status(400).json({
          success: false,
          message: 'Cocktail ID is required'
        });
        return;
      }

      // Call model to get cocktail details
      const cocktailDetails = this.cocktailModel.getCocktailById(parseInt(cocktailId as string));

      if (!cocktailDetails) {
        response.status(404).json({
          success: false,
          message: 'Cocktail not found'
        });
        return;
      }

      // Return cocktail details
      response.status(200).json({
        success: true,
        data: cocktailDetails,
        message: 'Cocktail details retrieved successfully'
      });
    } catch (error) {
      console.error('Controller error getting cocktail details:', error);
      response.status(500).json({
        success: false,
        message: 'Failed to retrieve cocktail details'
      });
    }
  }

  // Handle request to create a new cocktail order
  public async handleCreateOrder(request: NextApiRequest, response: NextApiResponse<ApiResponse>): Promise<void> {
    try {
      const orderData: CreateOrderRequest = request.body;

      // Validate required order data
      if (!orderData.cocktailId || !orderData.customerName || !orderData.orderQuantity) {
        response.status(400).json({
          success: false,
          message: 'Cocktail ID, customer name, and quantity are required'
        });
        return;
      }

      // Validate quantity is positive number
      if (orderData.orderQuantity <= 0) {
        response.status(400).json({
          success: false,
          message: 'Order quantity must be greater than zero'
        });
        return;
      }

      // Call model to create the order
      const orderResult = this.cocktailModel.createCocktailOrder(orderData);

      if (orderResult.success) {
        response.status(201).json({
          success: true,
          data: { orderId: orderResult.orderId },
          message: 'Cocktail order created successfully'
        });
      } else {
        response.status(500).json({
          success: false,
          message: 'Failed to create order'
        });
      }
    } catch (error) {
      console.error('Controller error creating order:', error);
      response.status(500).json({
        success: false,
        message: 'Failed to create cocktail order'
      });
    }
  }

  // Handle request to get all pending orders for bartender
  public async handleGetPendingOrders(request: NextApiRequest, response: NextApiResponse<ApiResponse>): Promise<void> {
    try {
      // Call model to retrieve pending orders
      const pendingOrdersList = this.cocktailModel.getAllPendingOrders();

      response.status(200).json({
        success: true,
        data: pendingOrdersList,
        message: 'Pending orders retrieved successfully'
      });
    } catch (error) {
      console.error('Controller error getting pending orders:', error);
      response.status(500).json({
        success: false,
        message: 'Failed to retrieve pending orders'
      });
    }
  }

  // Handle request to update order status
  public async handleUpdateOrderStatus(request: NextApiRequest, response: NextApiResponse<ApiResponse>): Promise<void> {
    try {
      const { orderId, orderStatus }: UpdateOrderStatusRequest = request.body;

      // Validate required parameters
      if (!orderId || !orderStatus) {
        response.status(400).json({
          success: false,
          message: 'Order ID and status are required'
        });
        return;
      }

      // Validate status value
      const validStatuses = ['pending', 'preparing', 'ready', 'completed'];
      if (!validStatuses.includes(orderStatus)) {
        response.status(400).json({
          success: false,
          message: 'Invalid order status'
        });
        return;
      }

      // Call model to update order status
      const updateResult = this.cocktailModel.updateOrderStatus(orderId, orderStatus);

      if (updateResult.success) {
        response.status(200).json({
          success: true,
          message: 'Order status updated successfully'
        });
      } else {
        response.status(404).json({
          success: false,
          message: 'Order not found or update failed'
        });
      }
    } catch (error) {
      console.error('Controller error updating order status:', error);
      response.status(500).json({
        success: false,
        message: 'Failed to update order status'
      });
    }
  }
}

export default CocktailController;

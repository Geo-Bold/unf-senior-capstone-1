// This is the bartender view for managing cocktail orders and updating status
import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { OrderWithCocktailDetails } from '../../types';

export default function BartenderOrdersPage() {
  const [pendingOrdersList, setPendingOrdersList] = useState<OrderWithCocktailDetails[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [statusUpdateMessage, setStatusUpdateMessage] = useState<string>('');

  // Fetch pending orders when component mounts
  useEffect(() => {
    fetchPendingOrders();
    // Set up automatic refresh every 30 seconds
    const refreshInterval = setInterval(fetchPendingOrders, 30000);
    
    // Cleanup interval on component unmount
    return () => clearInterval(refreshInterval);
  }, []);

  // Function to fetch pending orders from API
  const fetchPendingOrders = async (): Promise<void> => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/orders/pending');
      const result = await response.json();

      if (result.success) {
        setPendingOrdersList(result.data);
      } else {
        console.error('Failed to fetch pending orders:', result.message);
      }
    } catch (error) {
      console.error('Error fetching pending orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to update order status
  const handleOrderStatusUpdate = async (orderId: number, newStatus: string): Promise<void> => {
    try {
      setStatusUpdateMessage('Updating order status...');

      const response = await fetch('/api/orders/status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          orderId: orderId,
          orderStatus: newStatus
        })
      });

      const result = await response.json();

      if (result.success) {
        setStatusUpdateMessage('Order status updated successfully!');
        // Refresh the orders list to reflect changes
        await fetchPendingOrders();
        
        // Clear message after 3 seconds
        setTimeout(() => setStatusUpdateMessage(''), 3000);
      } else {
        setStatusUpdateMessage(`Error: ${result.message}`);
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      setStatusUpdateMessage('Error: Failed to update order status');
    }
  };

  // Function to format timestamp for display
  const formatOrderTimestamp = (timestamp: string): string => {
    const orderDate = new Date(timestamp);
    return orderDate.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Function to calculate total order value
  const calculateOrderTotal = (price: number, quantity: number): string => {
    return (price * quantity).toFixed(2);
  };

  return (
    <div className="bartender-orders-container">
      <Head>
        <title>Order Queue - Bartender Application</title>
        <meta name="description" content="Manage cocktail orders and update order status" />
      </Head>

      <main className="main-content">
        {/* Page header */}
        <header className="page-header">
          <h1>Cocktail Order Queue</h1>
          <p>Manage pending orders and update status</p>
          <div className="header-actions">
            <Link href="/">
              <button className="back-button">← Back to Home</button>
            </Link>
            <button 
              className="refresh-button"
              onClick={fetchPendingOrders}
              disabled={isLoading}
            >
              🔄 Refresh Orders
            </button>
          </div>
        </header>

        {/* Status update message */}
        {statusUpdateMessage && (
          <div className={`status-message ${statusUpdateMessage.startsWith('Error') ? 'error' : 'success'}`}>
            {statusUpdateMessage}
          </div>
        )}

        {/* Loading state */}
        {isLoading && (
          <div className="loading-section">
            <p>Loading pending orders...</p>
          </div>
        )}

        {/* Orders list */}
        {!isLoading && (
          <section className="orders-section">
            {pendingOrdersList.length === 0 ? (
              <div className="no-orders-message">
                <h2>No Pending Orders</h2>
                <p>All orders have been completed or no orders have been placed yet</p>
              </div>
            ) : (
              <div className="orders-list">
                <div className="orders-header">
                  <h2>Pending Orders ({pendingOrdersList.length})</h2>
                </div>
                
                {pendingOrdersList.map((order) => (
                  <div key={order.orderId} className="order-card">
                    <div className="order-header">
                      <span className="order-id">Order #{order.orderId}</span>
                      <span className="order-timestamp">
                        {formatOrderTimestamp(order.orderTimestamp)}
                      </span>
                    </div>

                    <div className="order-details">
                      <div className="customer-info">
                        <h3>{order.customerName}</h3>
                        <p className="cocktail-name">{order.cocktailName}</p>
                        <p className="cocktail-description">{order.cocktailDescription}</p>
                      </div>

                      <div className="order-info">
                        <div className="quantity-price">
                          <span className="quantity">Quantity: {order.orderQuantity}</span>
                          <span className="individual-price">
                            ${order.cocktailPrice.toFixed(2)} each
                          </span>
                          <span className="total-price">
                            Total: ${calculateOrderTotal(order.cocktailPrice, order.orderQuantity)}
                          </span>
                        </div>

                        {order.specialInstructions && (
                          <div className="special-instructions">
                            <strong>Special Instructions:</strong>
                            <p>{order.specialInstructions}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="order-actions">
                      <button 
                        className="status-button preparing"
                        onClick={() => handleOrderStatusUpdate(order.orderId, 'preparing')}
                      >
                        Mark as Preparing
                      </button>
                      <button 
                        className="status-button ready"
                        onClick={() => handleOrderStatusUpdate(order.orderId, 'ready')}
                      >
                        Mark as Ready
                      </button>
                      <button 
                        className="status-button completed"
                        onClick={() => handleOrderStatusUpdate(order.orderId, 'completed')}
                      >
                        Mark as Completed
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Inline styles for bartender orders page */}
      <style jsx>{`
        .bartender-orders-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .main-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }

        .page-header {
          text-align: center;
          color: white;
          margin-bottom: 30px;
          padding: 30px 0;
        }

        .page-header h1 {
          font-size: 2.5rem;
          margin-bottom: 10px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .page-header p {
          font-size: 1.1rem;
          opacity: 0.9;
          margin-bottom: 25px;
        }

        .header-actions {
          display: flex;
          gap: 15px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .back-button,
        .refresh-button {
          background: rgba(255,255,255,0.2);
          color: white;
          border: 1px solid rgba(255,255,255,0.3);
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .back-button:hover,
        .refresh-button:hover {
          background: rgba(255,255,255,0.3);
        }

        .refresh-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .status-message {
          max-width: 600px;
          margin: 0 auto 25px;
          padding: 15px;
          border-radius: 8px;
          text-align: center;
          font-weight: 600;
        }

        .status-message.success {
          background: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }

        .status-message.error {
          background: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }

        .loading-section {
          text-align: center;
          color: white;
          font-size: 1.2rem;
          padding: 50px 0;
        }

        .no-orders-message {
          background: white;
          border-radius: 12px;
          padding: 60px 40px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
        }

        .no-orders-message h2 {
          color: #333;
          margin-bottom: 15px;
        }

        .no-orders-message p {
          color: #666;
          font-size: 1.1rem;
        }

        .orders-section {
          margin-bottom: 40px;
        }

        .orders-header {
          margin-bottom: 25px;
        }

        .orders-header h2 {
          color: white;
          text-align: center;
          font-size: 1.8rem;
          text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
        }

        .orders-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .order-card {
          background: white;
          border-radius: 12px;
          padding: 25px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
          transition: transform 0.3s ease;
        }

        .order-card:hover {
          transform: translateY(-2px);
        }

        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 1px solid #eee;
        }

        .order-id {
          font-weight: bold;
          color: #667eea;
          font-size: 1.1rem;
        }

        .order-timestamp {
          color: #666;
          font-size: 0.9rem;
        }

        .order-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 25px;
          margin-bottom: 25px;
        }

        .customer-info h3 {
          color: #333;
          font-size: 1.3rem;
          margin-bottom: 10px;
        }

        .cocktail-name {
          color: #667eea;
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 8px;
          text-transform: capitalize;
        }

        .cocktail-description {
          color: #666;
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .quantity-price {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .quantity,
        .individual-price {
          color: #666;
          font-size: 0.95rem;
        }

        .total-price {
          color: #333;
          font-size: 1.1rem;
          font-weight: bold;
        }

        .special-instructions {
          margin-top: 15px;
          padding: 12px;
          background: #f8f9fa;
          border-radius: 6px;
          grid-column: 1 / -1;
        }

        .special-instructions strong {
          color: #333;
          display: block;
          margin-bottom: 8px;
        }

        .special-instructions p {
          color: #666;
          margin: 0;
          font-style: italic;
        }

        .order-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .status-button {
          padding: 10px 20px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          flex: 1;
          min-width: 140px;
        }

        .status-button.preparing {
          background: #ffc107;
          color: #856404;
        }

        .status-button.preparing:hover {
          background: #e0a800;
          transform: translateY(-2px);
        }

        .status-button.ready {
          background: #28a745;
          color: white;
        }

        .status-button.ready:hover {
          background: #218838;
          transform: translateY(-2px);
        }

        .status-button.completed {
          background: #6c757d;
          color: white;
        }

        .status-button.completed:hover {
          background: #5a6268;
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .order-details {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          
          .header-actions {
            flex-direction: column;
            align-items: center;
          }
          
          .order-actions {
            flex-direction: column;
          }
          
          .status-button {
            min-width: auto;
          }
        }
      `}</style>
    </div>
  );
}

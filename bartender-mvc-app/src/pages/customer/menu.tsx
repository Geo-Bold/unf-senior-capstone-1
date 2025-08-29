// This is the customer view for displaying cocktail menu and placing orders
import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Cocktail, CreateOrderRequest } from '../../types';

export default function CustomerMenuPage() {
  const [cocktailList, setCocktailList] = useState<Cocktail[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);
  const [showOrderForm, setShowOrderForm] = useState<boolean>(false);
  const [orderForm, setOrderForm] = useState<Omit<CreateOrderRequest, 'cocktailId'>>({
    customerName: '',
    orderQuantity: 1,
    specialInstructions: ''
  });
  const [orderStatus, setOrderStatus] = useState<string>('');

  // Fetch cocktail menu when component mounts
  useEffect(() => {
    fetchCocktailMenu();
  }, []);

  // Function to fetch cocktail menu from API
  const fetchCocktailMenu = async (): Promise<void> => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/cocktails');
      const result = await response.json();

      if (result.success) {
        setCocktailList(result.data);
      } else {
        console.error('Failed to fetch cocktail menu:', result.message);
      }
    } catch (error) {
      console.error('Error fetching cocktail menu:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle cocktail selection for ordering
  const handleCocktailSelection = (cocktail: Cocktail): void => {
    setSelectedCocktail(cocktail);
    setShowOrderForm(true);
    setOrderStatus('');
  };

  // Handle form input changes
  const handleFormInputChange = (fieldName: keyof typeof orderForm, value: string | number): void => {
    setOrderForm(previousForm => ({
      ...previousForm,
      [fieldName]: value
    }));
  };

  // Handle order form submission
  const handleOrderSubmission = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();

    // Validate form data
    if (!orderForm.customerName.trim()) {
      setOrderStatus('Error: Customer name is required');
      return;
    }

    if (orderForm.orderQuantity < 1) {
      setOrderStatus('Error: Quantity must be at least 1');
      return;
    }

    if (!selectedCocktail) {
      setOrderStatus('Error: No cocktail selected');
      return;
    }

    try {
      setOrderStatus('Placing order...');

      const orderData: CreateOrderRequest = {
        cocktailId: selectedCocktail.cocktailId,
        customerName: orderForm.customerName.trim(),
        orderQuantity: orderForm.orderQuantity,
        specialInstructions: orderForm.specialInstructions?.trim() || ''
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
      });

      const result = await response.json();

      if (result.success) {
        setOrderStatus('Success: Your order has been placed successfully!');
        // Reset form after successful order
        setOrderForm({
          customerName: '',
          orderQuantity: 1,
          specialInstructions: ''
        });
        setTimeout(() => {
          setShowOrderForm(false);
          setSelectedCocktail(null);
          setOrderStatus('');
        }, 3000);
      } else {
        setOrderStatus(`Error: ${result.message}`);
      }
    } catch (error) {
      console.error('Error placing order:', error);
      setOrderStatus('Error: Failed to place order. Please try again.');
    }
  };

  // Close order form
  const handleCloseOrderForm = (): void => {
    setShowOrderForm(false);
    setSelectedCocktail(null);
    setOrderStatus('');
    setOrderForm({
      customerName: '',
      orderQuantity: 1,
      specialInstructions: ''
    });
  };

  return (
    <div className="customer-menu-container">
      <Head>
        <title>Cocktail Menu - Bartender Application</title>
        <meta name="description" content="Browse our cocktail menu and place orders" />
      </Head>

      <main className="main-content">
        {/* Page header */}
        <header className="page-header">
          <h1>Cocktail Menu</h1>
          <p>Select your favorite cocktail and place an order</p>
          <Link href="/">
            <button className="back-button">← Back to Home</button>
          </Link>
        </header>

        {/* Loading state */}
        {isLoading && (
          <div className="loading-section">
            <p>Loading cocktail menu...</p>
          </div>
        )}

        {/* Cocktail menu grid */}
        {!isLoading && (
          <section className="cocktail-menu-section">
            <div className="cocktail-grid">
              {cocktailList.map((cocktail) => (
                <div key={cocktail.cocktailId} className="cocktail-card">
                  <h3 className="cocktail-name">{cocktail.cocktailName}</h3>
                  <p className="cocktail-description">{cocktail.cocktailDescription}</p>
                  <p className="cocktail-ingredients">
                    <strong>Ingredients:</strong> {cocktail.cocktailIngredients}
                  </p>
                  <div className="cocktail-footer">
                    <span className="cocktail-price">${cocktail.cocktailPrice.toFixed(2)}</span>
                    <button 
                      className="order-button"
                      onClick={() => handleCocktailSelection(cocktail)}
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Order form modal */}
        {showOrderForm && selectedCocktail && (
          <div className="modal-overlay">
            <div className="order-form-modal">
              <div className="modal-header">
                <h2>Place Order for {selectedCocktail.cocktailName}</h2>
                <button className="close-button" onClick={handleCloseOrderForm}>×</button>
              </div>

              <form onSubmit={handleOrderSubmission} className="order-form">
                <div className="form-group">
                  <label htmlFor="customerName">Customer Name *</label>
                  <input
                    type="text"
                    id="customerName"
                    value={orderForm.customerName}
                    onChange={(e) => handleFormInputChange('customerName', e.target.value)}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="orderQuantity">Quantity *</label>
                  <input
                    type="number"
                    id="orderQuantity"
                    min="1"
                    max="10"
                    value={orderForm.orderQuantity}
                    onChange={(e) => handleFormInputChange('orderQuantity', parseInt(e.target.value))}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="specialInstructions">Special Instructions</label>
                  <textarea
                    id="specialInstructions"
                    value={orderForm.specialInstructions}
                    onChange={(e) => handleFormInputChange('specialInstructions', e.target.value)}
                    placeholder="Any special requests or modifications"
                    rows={3}
                  />
                </div>

                <div className="order-summary">
                  <p><strong>Cocktail:</strong> {selectedCocktail.cocktailName}</p>
                  <p><strong>Price per drink:</strong> ${selectedCocktail.cocktailPrice.toFixed(2)}</p>
                  <p><strong>Total cost:</strong> ${(selectedCocktail.cocktailPrice * orderForm.orderQuantity).toFixed(2)}</p>
                </div>

                {orderStatus && (
                  <div className={`order-status ${orderStatus.startsWith('Success') ? 'success' : orderStatus.startsWith('Error') ? 'error' : 'info'}`}>
                    {orderStatus}
                  </div>
                )}

                <div className="form-actions">
                  <button type="button" onClick={handleCloseOrderForm} className="cancel-button">
                    Cancel
                  </button>
                  <button type="submit" className="submit-button">
                    Place Order
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* Inline styles for customer menu page */}
      <style jsx>{`
        .customer-menu-container {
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
          margin-bottom: 40px;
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
          margin-bottom: 20px;
        }

        .back-button {
          background: rgba(255,255,255,0.2);
          color: white;
          border: 1px solid rgba(255,255,255,0.3);
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .back-button:hover {
          background: rgba(255,255,255,0.3);
        }

        .loading-section {
          text-align: center;
          color: white;
          font-size: 1.2rem;
          padding: 50px 0;
        }

        .cocktail-menu-section {
          margin-bottom: 40px;
        }

        .cocktail-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 25px;
        }

        .cocktail-card {
          background: white;
          border-radius: 12px;
          padding: 25px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .cocktail-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.15);
        }

        .cocktail-name {
          color: #333;
          font-size: 1.5rem;
          margin-bottom: 12px;
          text-transform: capitalize;
        }

        .cocktail-description {
          color: #666;
          font-size: 1rem;
          line-height: 1.6;
          margin-bottom: 15px;
        }

        .cocktail-ingredients {
          color: #777;
          font-size: 0.9rem;
          line-height: 1.5;
          margin-bottom: 20px;
          font-style: italic;
        }

        .cocktail-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .cocktail-price {
          font-size: 1.3rem;
          font-weight: bold;
          color: #667eea;
        }

        .order-button {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 600;
        }

        .order-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(102, 126, 234, 0.4);
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

        .order-form-modal {
          background: white;
          border-radius: 12px;
          max-width: 500px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 25px;
          border-bottom: 1px solid #eee;
        }

        .modal-header h2 {
          color: #333;
          font-size: 1.4rem;
          margin: 0;
          text-transform: capitalize;
        }

        .close-button {
          background: none;
          border: none;
          font-size: 1.8rem;
          color: #999;
          cursor: pointer;
          padding: 0;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .close-button:hover {
          color: #666;
        }

        .order-form {
          padding: 25px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          color: #333;
          font-weight: 600;
          margin-bottom: 8px;
          text-transform: capitalize;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 1rem;
          transition: border-color 0.3s ease;
          box-sizing: border-box;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.1);
        }

        .order-summary {
          background: #f8f9fa;
          padding: 15px;
          border-radius: 6px;
          margin: 20px 0;
        }

        .order-summary p {
          margin: 8px 0;
          color: #333;
        }

        .order-status {
          padding: 12px;
          border-radius: 6px;
          margin: 15px 0;
          text-align: center;
          font-weight: 600;
        }

        .order-status.success {
          background: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }

        .order-status.error {
          background: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }

        .order-status.info {
          background: #cce7ff;
          color: #004085;
          border: 1px solid #b8daff;
        }

        .form-actions {
          display: flex;
          gap: 15px;
          justify-content: flex-end;
          margin-top: 25px;
        }

        .cancel-button {
          background: #6c757d;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 6px;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .cancel-button:hover {
          background: #5a6268;
        }

        .submit-button {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 600;
        }

        .submit-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(102, 126, 234, 0.4);
        }

        @media (max-width: 768px) {
          .cocktail-grid {
            grid-template-columns: 1fr;
          }
          
          .order-form-modal {
            width: 95%;
          }
          
          .form-actions {
            flex-direction: column;
          }
          
          .form-actions button {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

// This is the main homepage view that serves as entry point for customers and bartenders
import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function HomePage() {
  const [selectedUserType, setSelectedUserType] = useState<string>('');

  // Handle user type selection
  const handleUserTypeSelection = (userType: string) => {
    setSelectedUserType(userType);
  };

  return (
    <div className="homepage-container">
      <Head>
        <title>Bartender Application - Home</title>
        <meta name="description" content="Online bartender application for ordering cocktails" />
      </Head>

      <main className="main-content">
        {/* Application header */}
        <header className="application-header">
          <h1>Bartender Application</h1>
          <p>Welcome to our online cocktail ordering system</p>
        </header>

        {/* User type selection section */}
        <section className="user-selection-section">
          <h2>Please select your role</h2>
          
          <div className="user-type-buttons">
            {/* Customer/patron option */}
            <div className="user-type-card">
              <h3>Customer</h3>
              <p>View cocktail menu and place orders</p>
              <Link href="/customer/menu">
                <button 
                  className="primary-button"
                  onClick={() => handleUserTypeSelection('customer')}
                >
                  View Cocktail Menu
                </button>
              </Link>
            </div>

            {/* Bartender/staff option */}
            <div className="user-type-card">
              <h3>Bartender</h3>
              <p>Manage cocktail orders and update status</p>
              <Link href="/bartender/orders">
                <button 
                  className="primary-button"
                  onClick={() => handleUserTypeSelection('bartender')}
                >
                  View Order Queue
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Application features section */}
        <section className="features-section">
          <h2>Application Features</h2>
          <div className="features-grid">
            <div className="feature-item">
              <h4>Cocktail Menu</h4>
              <p>Browse our selection of premium cocktails with detailed descriptions and pricing</p>
            </div>
            <div className="feature-item">
              <h4>Easy Ordering</h4>
              <p>Place orders quickly with customer information and special instructions</p>
            </div>
            <div className="feature-item">
              <h4>Order Tracking</h4>
              <p>Bartenders can view and manage the order queue efficiently</p>
            </div>
            <div className="feature-item">
              <h4>Status Updates</h4>
              <p>Real-time order status updates from pending to ready for pickup</p>
            </div>
          </div>
        </section>
      </main>

      {/* Inline styles for homepage */}
      <style jsx>{`
        .homepage-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .main-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }

        .application-header {
          text-align: center;
          color: white;
          margin-bottom: 50px;
          padding: 40px 0;
        }

        .application-header h1 {
          font-size: 3rem;
          margin-bottom: 10px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .application-header p {
          font-size: 1.2rem;
          opacity: 0.9;
        }

        .user-selection-section {
          margin-bottom: 50px;
        }

        .user-selection-section h2 {
          text-align: center;
          color: white;
          margin-bottom: 30px;
          font-size: 2rem;
        }

        .user-type-buttons {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          margin-bottom: 40px;
        }

        .user-type-card {
          background: white;
          border-radius: 15px;
          padding: 40px;
          text-align: center;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .user-type-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        }

        .user-type-card h3 {
          color: #333;
          font-size: 1.8rem;
          margin-bottom: 15px;
        }

        .user-type-card p {
          color: #666;
          font-size: 1rem;
          margin-bottom: 25px;
          line-height: 1.6;
        }

        .primary-button {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 8px;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 600;
        }

        .primary-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
        }

        .features-section {
          background: white;
          border-radius: 15px;
          padding: 40px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }

        .features-section h2 {
          text-align: center;
          color: #333;
          margin-bottom: 30px;
          font-size: 2rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }

        .feature-item {
          text-align: center;
          padding: 20px;
        }

        .feature-item h4 {
          color: #667eea;
          font-size: 1.3rem;
          margin-bottom: 15px;
        }

        .feature-item p {
          color: #666;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .application-header h1 {
            font-size: 2rem;
          }
          
          .user-type-buttons {
            grid-template-columns: 1fr;
          }
          
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

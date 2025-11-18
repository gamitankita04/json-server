import axios from 'axios';
import React, { useEffect, useState } from 'react';

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  // Get current user from localStorage
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    setCurrentUser(user);
  }, []);

  // Fetch cart items for logged-in user only
  const getCartItems = async () => {
    if (!currentUser) {
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(`http://localhost:5000/cart?userId=${currentUser.id}`);
      setCartItems(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching cart items:', error);
      setLoading(false);
    }
  };

  // Remove item from cart
  const handleRemoveFromCart = async (cartItemId) => {
    try {
      await axios.delete(`http://localhost:5000/cart/${cartItemId}`);
      setCartItems(prevItems => prevItems.filter(item => item.id !== cartItemId));
      console.log('Item removed from cart');
    } catch (error) {
      console.error('Error removing item from cart:', error);
    }
  };

  // Update quantity
  const handleUpdateQuantity = async (cartItemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    try {
      await axios.patch(`http://localhost:5000/cart/${cartItemId}`, {
        quantity: newQuantity
      });
      
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === cartItemId ? { ...item, quantity: newQuantity } : item
        )
      );
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  // Calculate total price
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  };

  useEffect(() => {
    getCartItems();
  }, [currentUser]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Loading cart...</div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-purple-600 mb-8">Shopping Cart</h1>
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-gray-500 text-xl mb-4">Please login to view your cart</div>
            <p className="text-gray-400">You need to be logged in to see your cart items.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-purple-600 mb-8">Shopping Cart</h1>
        
        {/* User Info */}
        <div className="text-center mb-6">
          <p className="text-gray-600">
            Shopping cart for: <span className="font-semibold text-purple-600">{currentUser.name}</span>
          </p>
        </div>
        
        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 text-xl mb-4">Your cart is empty</div>
            <p className="text-gray-400">Add some artworks from the gallery!</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md">
            {/* Cart Items */}
            <div className="divide-y divide-gray-200">
              {cartItems.map((item) => (
                <div key={item.id} className="p-6 flex items-center space-x-4">
                  {/* Artwork Image */}
                  <div className="flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                  </div>
                  
                  {/* Item Details */}
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                    <p className="text-gray-600">₹{item.price}</p>
                  </div>
                  
                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 transition"
                      disabled={item.quantity <= 1}
                    >
                      <span className="text-lg">-</span>
                    </button>
                    
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    
                    <button
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 transition"
                    >
                      <span className="text-lg">+</span>
                    </button>
                  </div>
                  
                  {/* Item Total */}
                  <div className="text-right">
                    <p className="text-lg font-semibold">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  
                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemoveFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            
            {/* Cart Summary */}
            <div className="border-t border-gray-200 p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-semibold">Total:</span>
                <span className="text-2xl font-bold text-purple-600">
                  ₹{calculateTotal().toFixed(2)}
                </span>
              </div>
              
              <div className="flex space-x-4">
                <button 
                  onClick={() => window.history.back()}
                  className="flex-1 bg-gray-500 text-white py-3 px-6 rounded-lg hover:bg-gray-600 transition font-medium"
                >
                  Continue Shopping
                </button>
                <button className="flex-1 bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 transition font-medium">
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Cart Stats */}
        {cartItems.length > 0 && (
          <div className="mt-6 text-center text-gray-600">
            <p>{cartItems.length} item(s) in cart • Total: ₹{calculateTotal().toFixed(2)}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
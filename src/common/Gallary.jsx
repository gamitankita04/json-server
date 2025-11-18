import axios from 'axios';
import React from 'react';
import { useEffect, useState } from 'react';

function Gallery() { 
  const [artworks, setArtworks] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  // Get current user from localStorage
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    setCurrentUser(user);
  }, []);

  const handleLike = async (artId) => {
    if (!currentUser) {
      alert('Please login to like artworks!');
      return;
    }

    try {
      // Find the current artwork
      const artwork = artworks.find(art => art.id === artId);
      const newLikeStatus = !artwork.isLiked;
      
      await axios.patch(`http://localhost:5000/artworks/${artId}`, { 
        isLiked: newLikeStatus,
        likedBy: currentUser.id,
        likedByName: currentUser.name
      });
      
      console.log('Artwork liked status updated');
      
      // Update local state
      setArtworks(prevArtworks => 
        prevArtworks.map(art => 
          art.id === artId ? { 
            ...art, 
            isLiked: newLikeStatus,
            likedBy: currentUser.id,
            likedByName: currentUser.name
          } : art
        )
      );
    } catch (error) {
      console.error('Error liking artwork:', error);
    }
  };

  const handleAddToCart = async (art) => {
    if (!currentUser) {
      alert('Please login to add items to cart!');
      return;
    }

    try {
      // Check if item already exists in cart
      const cartResponse = await axios.get(`http://localhost:5000/cart?artId=${art.id}&userId=${currentUser.id}`);
      const existingCartItem = cartResponse.data[0];

      if (existingCartItem) {
        // Update quantity if item exists
        await axios.patch(`http://localhost:5000/cart/${existingCartItem.id}`, {
          quantity: existingCartItem.quantity + 1
        });
        alert('Item quantity updated in cart!');
      } else {
        // Add new item to cart
        await axios.post('http://localhost:5000/cart', {
          artId: art.id,
          userId: currentUser.id,
          userName: currentUser.name, // Add user name
          title: art.title,
          image: art.image,
          price: art.price,
          quantity: 1
        });
        alert('Added to cart successfully!');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const getArtworks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/artworks');
      setArtworks(response.data); 
      console.log('Fetched artworks:', response.data);   
    } catch (error) {
      console.error('Error fetching artworks:', error);
    }
  };

  useEffect(() => {
    getArtworks();
  }, []);

  return (
    <div className='p-3'>
      <div className='gap-3 mb-6'>
        <div className='text-purple-500 text-center font-bold text-5xl'>Gallery Component</div>
        <p className='text-center p-3'>This is the Gallery Page</p>
        
        {/* User Info */}
        {currentUser && (
          <div className='text-center text-gray-600'>
            Logged in as: <span className='font-semibold'>{currentUser.name}</span>
          </div>
        )}
      </div>
      
      <div className='center flex flex-wrap justify-center row-auto'>
        {artworks.map((art) => (
          <div key={art.id} className="relative group m-2">
            <img 
              src={art.image}
              alt={art.title}
              className="w-80 h-80 object-cover"
            />
            <div className="absolute bottom-0 left-0 bg-black bg-opacity-50 text-white w-full text-center py-2">
              {art.title}
              {art.price && <span className='block text-sm'>₹{art.price}</span>}
              {art.likedByName && (
                <span className='block text-xs text-green-300'>Liked by {art.likedByName}</span>
              )}
            </div>
            
            {/* Hover Overlay with Like & Add to Cart */}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
              <div className="flex space-x-4">
                {/* Like Button */}
                <button 
                  onClick={() => handleLike(art.id)}
                  className="bg-white p-3 rounded-full hover:bg-red-50 transition hover:scale-110"
                  disabled={!currentUser}
                  title={currentUser ? 'Like this artwork' : 'Please login to like'}
                >
                  <svg 
                    className={`w-6 h-6 ${art.isLiked ? 'text-red-500 fill-current' : 'text-gray-700'}`} 
                    fill={art.isLiked ? "currentColor" : "none"} 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
                
                {/* Add to Cart Button */}
                <button 
                  onClick={() => handleAddToCart(art)}
                  className="bg-white p-3 rounded-full hover:bg-green-50 transition hover:scale-110"
                  disabled={!currentUser}
                  title={currentUser ? 'Add to cart' : 'Please login to add to cart'}
                >
                  <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Login Required Message */}
            {!currentUser && (
              <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="text-white text-center p-4">
                  <p className="font-semibold">Login Required</p>
                  <p className="text-sm">Please login to like and add to cart</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Gallery;
"use client";

import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const CartContext = createContext();

// Static product data for testing
const STATIC_PRODUCTS = {
  "variant_01": {
    id: "variant_01",
    title: "Basic",
    price: 199.99,
    product_handle: "komet"
  },
  "variant_02": {
    id: "variant_02",
    title: "Essential",
    price: 299.99,
    product_handle: "komet"
  },
  "variant_03": {
    id: "variant_03",
    title: "Ultimate",
    price: 399.99,
    product_handle: "komet"
  },
  "variant_04": {
    id: "variant_04",
    title: "Trigger",
    price: 149.99,
    product_handle: "komet"
  },
  "variant_05": {
    id: "variant_05",
    title: "Receiver",
    price: 79.99,
    product_handle: "komet"
  },
  "cable_variant": {
    id: "cable_variant",
    title: "Camera Cable",
    price: 10.00,
    product_handle: "camera-cable"
  }
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [couponCodeLoading, setCouponCodeLoading] = useState(false); // For coupon code loading state
  
  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      } else {
        // Initialize empty cart
        const emptyCart = {
          id: 'cart_' + Math.random().toString(36).substr(2, 9),
          items: [],
          total: 0,
          discount_code: null,
          discount_total: 0,
          discount_type: null
        };
        setCart(emptyCart);
        localStorage.setItem('cart', JSON.stringify(emptyCart));
      }
    } catch (error) {
      console.error('Error initializing cart:', error);
      setError('Failed to initialize cart');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (cart) {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart]);

  const addToCart = async (variantId, quantity = 1, metadata = null) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const variant = STATIC_PRODUCTS[variantId];
      if (!variant) {
        throw new Error('Product variant not found');
      }

      const newCart = { ...cart };
      
      // Get the correct price - use metadata price if available
      const unitPrice = metadata && typeof metadata.price === 'number' 
        ? metadata.price 
        : variant.price;
      
      // For camera-cable products, check if an identical cable exists
      if (variant.product_handle === 'camera-cable') {
        // Find existing cable with same type and cable_name
        const existingCableIndex = newCart.items.findIndex(item => 
          item.product_handle === 'camera-cable' &&
          item.metadata?.type === metadata?.type &&
          item.metadata?.cable_name === metadata?.cable_name
        );

        if (existingCableIndex >= 0) {
          // Update existing cable quantity
          newCart.items[existingCableIndex].quantity += quantity;
        } else {
          // Add as new cable item
          newCart.items.push({
            id: 'item_' + Math.random().toString(36).substr(2, 9),
            variant_id: variantId,
            variant_title: variant.title,
            product_handle: variant.product_handle,
            quantity: quantity,
            unit_price: unitPrice,
            metadata: metadata  // This contains type, cable_name, brand, model, and unique id
          });
        }
      } else {
        // For non-cable products, check if it exists and update quantity
        const existingItemIndex = newCart.items.findIndex(item => item.variant_id === variantId);
        if (existingItemIndex >= 0) {
          newCart.items[existingItemIndex].quantity += quantity;
          // Update pricing data if provided in metadata
          if (metadata && typeof metadata.price === 'number') {
            newCart.items[existingItemIndex].unit_price = metadata.price;
            newCart.items[existingItemIndex].metadata = metadata;
          }
        } else {
          newCart.items.push({
            id: 'item_' + Math.random().toString(36).substr(2, 9),
            variant_id: variantId,
            variant_title: variant.title,
            product_handle: variant.product_handle,
            quantity: quantity,
            unit_price: unitPrice,
            metadata: metadata
          });
        }
      }

      // Update total and recalculate discount if a coupon is applied
      newCart.total = calculateTotal(newCart.items);
      
      if (newCart.discount_code) {
        // Recalculate discount amount based on new cart total
        if (newCart.discount_type === 'Percentage') {
          newCart.discount_total = (newCart.discount_value / 100) * newCart.total;
        }
        // Fixed discounts don't need to be recalculated
      }
      
      setCart(newCart);
      return true;
    } catch (error) {
      console.error('Error adding to cart:', error);
      setError(error.message);
      toast.error(error.message || 'Failed to add item to cart');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromCart = async (itemId) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const newCart = { ...cart };
      const itemToRemove = newCart.items.find(item => item.id === itemId);
      
      if (itemToRemove) {
        // If removing a Komet product, also remove its associated cables
        if (itemToRemove.product_handle === 'komet' && itemToRemove.metadata?.cables) {
          // Remove the main product and all its associated cables
          newCart.items = newCart.items.filter(item => 
            item.id !== itemId && // not the main product
            !(item.product_handle === 'camera-cable' && // not a cable that belongs to this product
              itemToRemove.metadata.cables.some(cable => 
                JSON.stringify(cable) === JSON.stringify(item.metadata)
              ))
          );
        } else {
          // For other items, just remove the specific item
          newCart.items = newCart.items.filter(item => item.id !== itemId);
        }
      }
      
      newCart.total = calculateTotal(newCart.items);
      
      // Recalculate discount if a coupon is applied
      if (newCart.discount_code) {
        // Recalculate discount amount based on new cart total
        if (newCart.discount_type === 'Percentage') {
          newCart.discount_total = (newCart.discount_value / 100) * newCart.total;
        }
        // For fixed discounts, keep the same amount unless cart is now empty
        if (newCart.items.length === 0) {
          newCart.discount_total = 0;
          newCart.discount_code = null;
          newCart.discount_type = null;
          newCart.discount_value = 0;
        }
      }
      
      setCart(newCart);
    } catch (error) {
      console.error('Error removing from cart:', error);
      setError(error.message);
      toast.error(error.message || 'Failed to remove item from cart');
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const newCart = { ...cart };
      const itemIndex = newCart.items.findIndex(item => item.id === itemId);
      if (itemIndex >= 0) {
        newCart.items[itemIndex].quantity = quantity;
        newCart.total = calculateTotal(newCart.items);
        
        // Recalculate discount if a coupon is applied
        if (newCart.discount_code) {
          // Recalculate discount amount based on new cart total
          if (newCart.discount_type === 'Percentage') {
            newCart.discount_total = (newCart.discount_value / 100) * newCart.total;
          }
        }
        
        setCart(newCart);
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
      setError(error.message);
      toast.error(error.message || 'Failed to update quantity');
    } finally {
      setIsLoading(false);
    }
  };

  const calculateTotal = (items) => {
    return items.reduce((sum, item) => sum + (item.unit_price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  };

  const getCartTotal = () => {
    // Return the total minus any discount
    if (cart?.discount_total) {
      return Math.max(0, cart.total - cart.discount_total);
    }
    return cart?.total || 0;
  };
  
  // Get the original cart total without discounts
  const getOriginalCartTotal = () => {
    return cart?.total || 0;
  };

  const clearCart = () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const emptyCart = {
        id: 'cart_' + Math.random().toString(36).substr(2, 9),
        items: [],
        total: 0,
        discount_code: null,
        discount_total: 0,
        discount_type: null,
        discount_value: 0
      };
      setCart(emptyCart);
      localStorage.setItem('cart', JSON.stringify(emptyCart));
    } catch (error) {
      console.error('Error clearing cart:', error);
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };
  
  // Apply a discount code to the cart
  const applyCouponCode = async (code) => {
    setCouponCodeLoading(true);
    setError(null);
    
    try {
      if (!code || code.trim() === '') {
        throw new Error('Please enter a valid coupon code');
      }
      
      // Check if the coupon code exists and is valid
      const { data, error } = await supabase
        .from('product_coupon')
        .select('*')
        .eq('coupon', code.toUpperCase())
        .single();
      
      if (error) {
        throw new Error('Invalid coupon code');
      }
      
      if (!data) {
        throw new Error('Coupon code not found');
      }
      
      // Check if the coupon has expired
      const currentDate = new Date();
      const validFrom = new Date(data.valid_from);
      const validTo = data.valid_to ? new Date(data.valid_to) : null;
      
      if (currentDate < validFrom) {
        throw new Error('This coupon is not valid yet');
      }
      
      if (validTo && currentDate > validTo) {
        throw new Error('This coupon has expired');
      }
      
      // Apply the discount
      const newCart = { ...cart };
      newCart.discount_code = data.coupon;
      newCart.discount_type = data.type;
      newCart.discount_value = data.value;
      
      // Calculate the discount amount
      if (data.type === 'Percentage') {
        // For percentage discounts, calculate the percentage of the cart total
        newCart.discount_total = (data.value / 100) * newCart.total;
      } else if (data.type === 'Fixed') {
        // For fixed discounts, apply the fixed amount
        newCart.discount_total = data.value;
      } else {
        throw new Error('Invalid discount type');
      }
      
      // Make sure discount doesn't exceed cart total
      if (newCart.discount_total > newCart.total) {
        newCart.discount_total = newCart.total;
      }
      
      setCart(newCart);
      toast.success('Coupon code applied successfully!');
      return true;
    } catch (error) {
      console.error('Error applying coupon:', error);
      setError(error.message);
      toast.error(error.message || 'Failed to apply coupon');
      return false;
    } finally {
      setCouponCodeLoading(false);
    }
  };
  
  // Remove the discount code from the cart
  const removeCouponCode = () => {
    try {
      const newCart = { ...cart };
      newCart.discount_code = null;
      newCart.discount_total = 0;
      newCart.discount_type = null;
      newCart.discount_value = 0;
      
      setCart(newCart);
      toast.success('Coupon code removed');
      return true;
    } catch (error) {
      console.error('Error removing coupon:', error);
      toast.error('Failed to remove coupon');
      return false;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        getCartCount,
        getCartTotal,
        getOriginalCartTotal,
        isLoading,
        error,
        clearCart,
        applyCouponCode,
        removeCouponCode,
        couponCodeLoading
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

import { useState, useCallback } from 'react';
import { PRODUCTS, PRODUCT_CATEGORIES, getProductsByCategory, searchProducts } from '../data/productCatalog';

const CONVERSATION_STEPS = {
  WELCOME: 'welcome',
  CATEGORY_SELECTION: 'category_selection',
  PRODUCT_BROWSING: 'product_browsing',
  PRODUCT_DETAILS: 'product_details',
  SIZE_SELECTION: 'size_selection',
  ADD_TO_CART: 'add_to_cart',
  CART_REVIEW: 'cart_review',
  CHECKOUT: 'checkout',
  PAYMENT: 'payment',
  CONFIRMATION: 'confirmation',
  ORDER_TRACKING: 'order_tracking'
};

// Fashion qualification questions (currently unused but available for future enhancement)
// const FASHION_QUALIFICATION_QUESTIONS = [
//   {
//     id: 'style_preference',
//     question: "What's your style preference?",
//     quickReplies: ['Casual', 'Professional', 'Trendy', 'Classic', 'Bohemian'],
//     type: 'single_choice'
//   },
//   {
//     id: 'occasion',
//     question: "What occasion are you shopping for?",
//     quickReplies: ['Work/Office', 'Date Night', 'Casual Weekend', 'Special Event', 'Just browsing'],
//     type: 'single_choice'
//   },
//   {
//     id: 'budget_range',
//     question: "What's your budget range?",
//     quickReplies: ['Under $50', '$50 - $100', '$100 - $200', '$200+', 'Flexible'],
//     type: 'single_choice'
//   },
//   {
//     id: 'size_preference',
//     question: "What size are you typically?",
//     quickReplies: ['XS/S', 'M', 'L', 'XL/XXL', 'Not sure'],
//     type: 'single_choice'
//   }
// ];

export const useFashionConversationFlow = () => {
  const [currentStep, setCurrentStep] = useState(CONVERSATION_STEPS.WELCOME);
  const [userData, setUserData] = useState({});
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentProducts, setCurrentProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [cart, setCart] = useState([]);
  const [orderDetails, setOrderDetails] = useState(null);

  const getNextMessage = useCallback(() => {
    switch (currentStep) {
      case CONVERSATION_STEPS.WELCOME:
        return {
          id: Date.now(),
          text: "👋 Welcome to StyleHub! I'm your personal fashion assistant. I'll help you find the perfect outfit that matches your style and budget. Let me ask you a few quick questions to personalize your shopping experience!",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Start Shopping!', 'Tell me about StyleHub', 'View Latest Collection']
        };
      
      case CONVERSATION_STEPS.CATEGORY_SELECTION:
        return {
          id: Date.now(),
          text: "Great! Let's start by exploring our collections. What are you in the mood for today?",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['👗 Women\'s Clothing', '👔 Men\'s Clothing', '👜 Accessories', '👟 Shoes', '🔥 Sale Items']
        };
      
      case CONVERSATION_STEPS.PRODUCT_BROWSING:
        return {
          id: Date.now(),
          text: `Here are some amazing ${selectedCategory} options for you:`,
          sender: 'bot',
          timestamp: new Date(),
          products: currentProducts.slice(0, 3) // Show first 3 products
        };
      
      case CONVERSATION_STEPS.PRODUCT_DETAILS:
        return {
          id: Date.now(),
          text: `Here are the details for ${selectedProduct?.name}:`,
          sender: 'bot',
          timestamp: new Date(),
          product: selectedProduct
        };
      
      case CONVERSATION_STEPS.SIZE_SELECTION:
        return {
          id: Date.now(),
          text: `Perfect choice! ${selectedProduct?.name} is available in these sizes:`,
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: selectedProduct?.sizes || []
        };
      
      case CONVERSATION_STEPS.CART_REVIEW:
        return {
          id: Date.now(),
          text: `Here's your current cart (${cart.length} items):`,
          sender: 'bot',
          timestamp: new Date(),
          cart: cart,
          quickReplies: ['Proceed to Checkout', 'Continue Shopping', 'Remove Items']
        };
      
      case CONVERSATION_STEPS.CHECKOUT:
        return {
          id: Date.now(),
          text: "Ready to complete your order! Let me get your shipping details.",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Enter Shipping Info', 'Use Saved Address', 'Ask Questions']
        };
      
      case CONVERSATION_STEPS.CONFIRMATION:
        return {
          id: Date.now(),
          text: `🎉 Order confirmed! Your order #${orderDetails?.orderId} is being processed. You'll receive tracking info shortly!`,
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Track My Order', 'Continue Shopping', 'Contact Support']
        };
      
      default:
        return null;
    }
  }, [currentStep, selectedCategory, currentProducts, selectedProduct, cart, orderDetails]);

  const sendMessage = useCallback((text) => {
    switch (currentStep) {
      case CONVERSATION_STEPS.WELCOME:
        if (text.toLowerCase().includes('start') || text.toLowerCase().includes('shopping')) {
          setCurrentStep(CONVERSATION_STEPS.CATEGORY_SELECTION);
          return getNextMessage();
        }
        return {
          id: Date.now(),
          text: "StyleHub is your personal fashion assistant! We offer curated collections of trendy and classic pieces for every occasion. Our AI helps you find the perfect fit and style. Ready to discover your next favorite outfit?",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Start Shopping!', 'Tell me more', 'View Collections']
        };
      
      case CONVERSATION_STEPS.CATEGORY_SELECTION:
        // Handle category selection
        if (text.includes("Women's") || text.includes("👗")) {
          setSelectedCategory(PRODUCT_CATEGORIES.WOMEN);
          setCurrentProducts(getProductsByCategory(PRODUCT_CATEGORIES.WOMEN));
        } else if (text.includes("Men's") || text.includes("👔")) {
          setSelectedCategory(PRODUCT_CATEGORIES.MEN);
          setCurrentProducts(getProductsByCategory(PRODUCT_CATEGORIES.MEN));
        } else if (text.includes("Accessories") || text.includes("👜")) {
          setSelectedCategory(PRODUCT_CATEGORIES.ACCESSORIES);
          setCurrentProducts(getProductsByCategory(PRODUCT_CATEGORIES.ACCESSORIES));
        } else if (text.includes("Shoes") || text.includes("👟")) {
          setSelectedCategory(PRODUCT_CATEGORIES.SHOES);
          setCurrentProducts(getProductsByCategory(PRODUCT_CATEGORIES.SHOES));
        } else if (text.includes("Sale") || text.includes("🔥")) {
          setSelectedCategory('sale');
          setCurrentProducts(PRODUCTS.filter(p => p.originalPrice > p.price));
        }
        
        setCurrentStep(CONVERSATION_STEPS.PRODUCT_BROWSING);
        return getNextMessage();
      
      case CONVERSATION_STEPS.PRODUCT_BROWSING:
        // Handle product selection or search
        const selectedProductFromText = currentProducts.find(product => 
          text.toLowerCase().includes(product.name.toLowerCase()) ||
          text.toLowerCase().includes(product.id.toLowerCase())
        );
        
        if (selectedProductFromText) {
          setSelectedProduct(selectedProductFromText);
          setCurrentStep(CONVERSATION_STEPS.PRODUCT_DETAILS);
          return getNextMessage();
        }
        
        // Handle search
        if (text.toLowerCase().includes('search') || text.toLowerCase().includes('find')) {
          const searchResults = searchProducts(text);
          setCurrentProducts(searchResults);
          return {
            id: Date.now(),
            text: `Found ${searchResults.length} items matching your search!`,
            sender: 'bot',
            timestamp: new Date(),
            products: searchResults.slice(0, 3)
          };
        }
        
        return {
          id: Date.now(),
          text: "I can help you find specific items! Try searching for something like 'dress', 'jeans', or 'shoes', or select one of the products above.",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Search Products', 'View All Categories', 'Show Featured Items']
        };
      
      case CONVERSATION_STEPS.PRODUCT_DETAILS:
        if (text.toLowerCase().includes('add') || text.toLowerCase().includes('cart')) {
          setCurrentStep(CONVERSATION_STEPS.SIZE_SELECTION);
          return getNextMessage();
        }
        return {
          id: Date.now(),
          text: "Would you like to add this to your cart? I can also show you similar items or help you find the perfect size!",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Add to Cart', 'Show Similar Items', 'Check Availability', 'Back to Browse']
        };
      
      case CONVERSATION_STEPS.SIZE_SELECTION:
        if (selectedProduct?.sizes.includes(text)) {
          setSelectedSize(text);
          // Add to cart
          const cartItem = {
            id: `${selectedProduct.id}-${text}`,
            product: selectedProduct,
            size: text,
            quantity: 1,
            price: selectedProduct.price
          };
          setCart(prev => [...prev, cartItem]);
          setCurrentStep(CONVERSATION_STEPS.CART_REVIEW);
          return {
            id: Date.now(),
            text: `Great! Added ${selectedProduct.name} (Size: ${text}) to your cart!`,
            sender: 'bot',
            timestamp: new Date(),
            quickReplies: ['View Cart', 'Continue Shopping', 'Proceed to Checkout']
          };
        }
        return {
          id: Date.now(),
          text: "Please select a valid size from the options above.",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: selectedProduct?.sizes || []
        };
      
      case CONVERSATION_STEPS.CART_REVIEW:
        if (text.toLowerCase().includes('checkout') || text.toLowerCase().includes('proceed')) {
          setCurrentStep(CONVERSATION_STEPS.CHECKOUT);
          return getNextMessage();
        } else if (text.toLowerCase().includes('continue') || text.toLowerCase().includes('shopping')) {
          setCurrentStep(CONVERSATION_STEPS.CATEGORY_SELECTION);
          return getNextMessage();
        }
        return {
          id: Date.now(),
          text: "What would you like to do with your cart?",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Proceed to Checkout', 'Continue Shopping', 'Remove Items']
        };
      
      case CONVERSATION_STEPS.CHECKOUT:
        if (text.toLowerCase().includes('shipping') || text.toLowerCase().includes('address')) {
          return {
            id: Date.now(),
            text: "Perfect! I'll open the checkout form for you to enter your shipping details and complete your order.",
            sender: 'bot',
            timestamp: new Date(),
            action: 'open_checkout'
          };
        }
        return {
          id: Date.now(),
          text: "Ready to complete your order! Please provide your shipping information.",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Enter Shipping Info', 'Use Saved Address', 'Ask Questions']
        };
      
      case CONVERSATION_STEPS.CONFIRMATION:
        if (text.toLowerCase().includes('track') || text.toLowerCase().includes('status')) {
          setCurrentStep(CONVERSATION_STEPS.ORDER_TRACKING);
          return {
            id: Date.now(),
            text: `Your order #${orderDetails?.orderId} status:\n\n📦 Order Confirmed\n🚚 Preparing for Shipment\n📧 Tracking details sent to your email\n\nExpected delivery: 3-5 business days`,
            sender: 'bot',
            timestamp: new Date(),
            quickReplies: ['Continue Shopping', 'Contact Support', 'View Order History']
          };
        }
        return {
          id: Date.now(),
          text: "Is there anything else I can help you with?",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Track My Order', 'Continue Shopping', 'Contact Support']
        };
      
      default:
        return {
          id: Date.now(),
          text: "I'm here to help! What would you like to do?",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Start Shopping', 'View Cart', 'Track Order', 'Contact Support']
        };
    }
  }, [currentStep, selectedCategory, currentProducts, selectedProduct, cart, orderDetails]);

  const handleOrderComplete = useCallback((orderData) => {
    setOrderDetails(orderData);
    setCurrentStep(CONVERSATION_STEPS.CONFIRMATION);
    setCart([]); // Clear cart after successful order
  }, []);

  const isComplete = currentStep === CONVERSATION_STEPS.CONFIRMATION;

  return {
    currentStep,
    userData,
    sendMessage,
    getNextMessage,
    isComplete,
    selectedCategory,
    currentProducts,
    selectedProduct,
    cart,
    orderDetails,
    handleOrderComplete
  };
};

import { useState, useCallback } from 'react';

const CONVERSATION_STEPS = {
  WELCOME: 'welcome',
  QUALIFICATION: 'qualification',
  RECOMMENDATIONS: 'recommendations',
  PRODUCT_DETAILS: 'product_details',
  ORDER_PLACEMENT: 'order_placement',
  CONFIRMATION: 'confirmation',
  TRACKING: 'tracking'
};

const QUALIFICATION_QUESTIONS = [
  {
    id: 'business_type',
    question: "What type of business are you running?",
    quickReplies: ['E-commerce', 'Service Business', 'Restaurant/Food', 'Retail Store', 'Other'],
    type: 'single_choice'
  },
  {
    id: 'budget_range',
    question: "What's your monthly marketing budget?",
    quickReplies: ['Under $500', '$500 - $1,500', '$1,500 - $5,000', '$5,000+', 'Not sure'],
    type: 'single_choice'
  },
  {
    id: 'current_challenges',
    question: "What's your biggest marketing challenge right now?",
    quickReplies: ['Getting more leads', 'Converting leads to customers', 'Customer retention', 'Brand awareness', 'Other'],
    type: 'single_choice'
  },
  {
    id: 'timeline',
    question: "When are you looking to implement a solution?",
    quickReplies: ['Immediately', 'Within 1 month', 'Within 3 months', 'Just exploring', 'Not urgent'],
    type: 'single_choice'
  }
];

const PRODUCTS = [
  {
    id: 'basic_plan',
    name: 'LeadFlow Starter',
    price: '$99/month',
    description: 'Perfect for small businesses getting started with automated lead nurturing.',
    features: ['Up to 500 leads/month', 'Basic WhatsApp automation', 'Email integration', 'Analytics dashboard'],
    emoji: '🚀',
    targetAudience: ['Under $500', 'Under $1,500']
  },
  {
    id: 'professional_plan',
    name: 'LeadFlow Professional',
    price: '$299/month',
    description: 'Advanced features for growing businesses ready to scale their lead conversion.',
    features: ['Up to 2,000 leads/month', 'Advanced automation', 'CRM integration', 'A/B testing', 'Priority support'],
    emoji: '💼',
    targetAudience: ['$500 - $1,500', '$1,500 - $5,000']
  },
  {
    id: 'enterprise_plan',
    name: 'LeadFlow Enterprise',
    price: '$799/month',
    description: 'Complete solution for established businesses with high-volume lead generation.',
    features: ['Unlimited leads', 'Custom integrations', 'Dedicated account manager', 'Advanced analytics', 'White-label options'],
    emoji: '🏢',
    targetAudience: ['$1,500 - $5,000', '$5,000+']
  }
];

export const useConversationFlow = () => {
  const [currentStep, setCurrentStep] = useState(CONVERSATION_STEPS.WELCOME);
  const [userData, setUserData] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderDetails, setOrderDetails] = useState(null);

  const getNextMessage = useCallback(() => {
    switch (currentStep) {
      case CONVERSATION_STEPS.WELCOME:
        return {
          id: Date.now(),
          text: "Hi! 👋 I'm here to help you find the perfect lead nurturing solution for your business. Let me ask you a few quick questions to understand your needs better.",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Let\'s get started!', 'Tell me more about LeadFlow']
        };
      
      case CONVERSATION_STEPS.QUALIFICATION:
        const question = QUALIFICATION_QUESTIONS[currentQuestionIndex];
        return {
          id: Date.now(),
          text: question.question,
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: question.quickReplies
        };
      
      case CONVERSATION_STEPS.RECOMMENDATIONS:
        return {
          id: Date.now(),
          text: `Based on your answers, I've found some perfect solutions for your business! Here are my recommendations:`,
          sender: 'bot',
          timestamp: new Date(),
          products: recommendedProducts
        };
      
      case CONVERSATION_STEPS.ORDER_PLACEMENT:
        return {
          id: Date.now(),
          text: `Great choice! You've selected ${selectedProduct?.name}. Let's get you set up with this plan.`,
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Proceed to Payment', 'Ask Questions', 'Compare Plans']
        };
      
      case CONVERSATION_STEPS.CONFIRMATION:
        return {
          id: Date.now(),
          text: `🎉 Congratulations! Your order has been confirmed. Order ID: ${orderDetails?.orderId}. You'll receive a confirmation email shortly with setup instructions.`,
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Track My Order', 'Setup Instructions', 'Contact Support']
        };
      
      case CONVERSATION_STEPS.TRACKING:
        return {
          id: Date.now(),
          text: `Your LeadFlow setup is in progress! Here's what's happening:\n\n✅ Order Confirmed\n🔄 Account Setup\n⏳ WhatsApp Integration\n📧 Welcome Email Sent\n\nExpected completion: Within 24 hours`,
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Check Status', 'Contact Support', 'View Dashboard']
        };
      
      default:
        return null;
    }
  }, [currentStep, currentQuestionIndex, recommendedProducts]);

  const sendMessage = useCallback((text) => {
    switch (currentStep) {
      case CONVERSATION_STEPS.WELCOME:
        if (text.toLowerCase().includes('start') || text.toLowerCase().includes('get started')) {
          setCurrentStep(CONVERSATION_STEPS.QUALIFICATION);
          return getNextMessage();
        }
        return {
          id: Date.now(),
          text: "LeadFlow is an intelligent WhatsApp-based lead nurturing system that helps SMEs convert more leads into customers through personalized, automated conversations. Ready to see how it can help your business?",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Yes, let\'s start!', 'Tell me more']
        };
      
      case CONVERSATION_STEPS.QUALIFICATION:
        const question = QUALIFICATION_QUESTIONS[currentQuestionIndex];
        const fieldName = question.id;
        
        // Store user's answer
        setUserData(prev => ({
          ...prev,
          [fieldName]: text
        }));
        
        // Move to next question or recommendations
        if (currentQuestionIndex < QUALIFICATION_QUESTIONS.length - 1) {
          setCurrentQuestionIndex(prev => prev + 1);
          setTimeout(() => {
            return getNextMessage();
          }, 1000);
        } else {
          // All questions answered, generate recommendations
          generateRecommendations({ ...userData, [fieldName]: text });
          setCurrentStep(CONVERSATION_STEPS.RECOMMENDATIONS);
          setTimeout(() => {
            return getNextMessage();
          }, 1000);
        }
        
        return {
          id: Date.now(),
          text: `Got it! ${text}`,
          sender: 'bot',
          timestamp: new Date()
        };
      
      case CONVERSATION_STEPS.RECOMMENDATIONS:
        if (text.toLowerCase().includes('learn more') || text.toLowerCase().includes('details')) {
          setCurrentStep(CONVERSATION_STEPS.PRODUCT_DETAILS);
          return {
            id: Date.now(),
            text: "I'd be happy to provide more details! Which specific aspect would you like to know more about?",
            sender: 'bot',
            timestamp: new Date(),
            quickReplies: ['Pricing details', 'Features comparison', 'Implementation process', 'Success stories']
          };
        }
        
        // Check if user selected a product
        const selectedProductFromText = recommendedProducts.find(product => 
          text.toLowerCase().includes(product.name.toLowerCase()) ||
          text.toLowerCase().includes('starter') && product.id === 'basic_plan' ||
          text.toLowerCase().includes('professional') && product.id === 'professional_plan' ||
          text.toLowerCase().includes('enterprise') && product.id === 'enterprise_plan'
        );
        
        if (selectedProductFromText) {
          setSelectedProduct(selectedProductFromText);
          setCurrentStep(CONVERSATION_STEPS.ORDER_PLACEMENT);
          return {
            id: Date.now(),
            text: `Excellent choice! You've selected ${selectedProductFromText.name} (${selectedProductFromText.price}). This plan includes ${selectedProductFromText.features.join(', ')}. Ready to get started?`,
            sender: 'bot',
            timestamp: new Date(),
            quickReplies: ['Yes, let\'s proceed!', 'Tell me more', 'Compare with other plans']
          };
        }
        
        return {
          id: Date.now(),
          text: "Great choice! Would you like to learn more about any of these solutions or do you have any questions?",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Learn more', 'Ask questions', 'See pricing', 'Start free trial']
        };
      
      case CONVERSATION_STEPS.ORDER_PLACEMENT:
        if (text.toLowerCase().includes('proceed') || text.toLowerCase().includes('yes') || text.toLowerCase().includes('payment')) {
          return {
            id: Date.now(),
            text: "Perfect! I'll open the payment form for you. Please fill in your details to complete the order.",
            sender: 'bot',
            timestamp: new Date(),
            action: 'open_payment'
          };
        }
        return {
          id: Date.now(),
          text: "I'm here to help! What would you like to know about this plan?",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Proceed to Payment', 'Ask Questions', 'Compare Plans']
        };
      
      case CONVERSATION_STEPS.CONFIRMATION:
        if (text.toLowerCase().includes('track') || text.toLowerCase().includes('status')) {
          setCurrentStep(CONVERSATION_STEPS.TRACKING);
          return getNextMessage();
        }
        return {
          id: Date.now(),
          text: "Is there anything else I can help you with regarding your order?",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Track My Order', 'Setup Instructions', 'Contact Support']
        };
      
      case CONVERSATION_STEPS.TRACKING:
        return {
          id: Date.now(),
          text: "Your LeadFlow setup is progressing well! You'll receive updates via email and WhatsApp. Feel free to reach out if you have any questions.",
          sender: 'bot',
          timestamp: new Date(),
          quickReplies: ['Check Status', 'Contact Support', 'View Dashboard']
        };
      
      default:
        return {
          id: Date.now(),
          text: "I'm here to help! What would you like to know?",
          sender: 'bot',
          timestamp: new Date()
        };
    }
  }, [currentStep, currentQuestionIndex, userData, getNextMessage]);

  const generateRecommendations = useCallback((data) => {
    const budget = data.budget_range;
    const businessType = data.business_type;
    const challenges = data.current_challenges;
    
    // Simple recommendation logic based on budget and business needs
    let recommendations = [];
    
    if (budget === 'Under $500' || budget === 'Under $1,500') {
      recommendations.push(PRODUCTS[0]); // Starter plan
    }
    
    if (budget === '$500 - $1,500' || budget === '$1,500 - $5,000') {
      recommendations.push(PRODUCTS[1]); // Professional plan
    }
    
    if (budget === '$1,500 - $5,000' || budget === '$5,000+') {
      recommendations.push(PRODUCTS[2]); // Enterprise plan
    }
    
    // If no specific budget match, recommend based on business type
    if (recommendations.length === 0) {
      if (businessType === 'E-commerce' || businessType === 'Service Business') {
        recommendations.push(PRODUCTS[1]); // Professional
      } else {
        recommendations.push(PRODUCTS[0]); // Starter
      }
    }
    
    setRecommendedProducts(recommendations);
  }, []);

  const handlePaymentSuccess = useCallback((paymentData) => {
    setOrderDetails(paymentData);
    setCurrentStep(CONVERSATION_STEPS.CONFIRMATION);
  }, []);

  const isComplete = currentStep === CONVERSATION_STEPS.CONFIRMATION;

  return {
    currentStep,
    userData,
    sendMessage,
    getNextMessage,
    isComplete,
    recommendedProducts,
    selectedProduct,
    orderDetails,
    handlePaymentSuccess
  };
};

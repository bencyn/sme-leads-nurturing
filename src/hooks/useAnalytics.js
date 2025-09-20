import { useState, useEffect, useCallback } from 'react';

// Analytics tracking hook for LeadFlow/StyleHub
export const useAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    totalConversations: 0,
    activeConversations: 0,
    completedOrders: 0,
    conversionRate: 0,
    averageOrderValue: 0,
    revenue: 0,
    topProducts: [],
    conversationSteps: {},
    userEngagement: {},
    performanceMetrics: {}
  });

  const [sessionData, setSessionData] = useState({
    sessionId: null,
    startTime: null,
    stepsCompleted: 0,
    currentStep: null,
    productsViewed: [],
    cartItems: [],
    timeSpent: 0
  });

  // Initialize session
  const initializeSession = useCallback(() => {
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const startTime = new Date();
    
    setSessionData({
      sessionId,
      startTime,
      stepsCompleted: 0,
      currentStep: 'welcome',
      productsViewed: [],
      cartItems: [],
      timeSpent: 0
    });

    // Track session start
    trackEvent('session_start', {
      sessionId,
      timestamp: startTime,
      userAgent: navigator.userAgent,
      referrer: document.referrer
    });

    return sessionId;
  }, []);

  // Track conversation step
  const trackStep = useCallback((step, data = {}) => {
    setSessionData(prev => ({
      ...prev,
      currentStep: step,
      stepsCompleted: prev.stepsCompleted + 1,
      timeSpent: Date.now() - prev.startTime.getTime()
    }));

    trackEvent('conversation_step', {
      step,
      sessionId: sessionData.sessionId,
      timestamp: new Date(),
      ...data
    });
  }, [sessionData.sessionId]);

  // Track product view
  const trackProductView = useCallback((product) => {
    setSessionData(prev => ({
      ...prev,
      productsViewed: [...prev.productsViewed, {
        productId: product.id,
        productName: product.name,
        category: product.category,
        price: product.price,
        timestamp: new Date()
      }]
    }));

    trackEvent('product_view', {
      productId: product.id,
      productName: product.name,
      category: product.category,
      price: product.price,
      sessionId: sessionData.sessionId,
      timestamp: new Date()
    });
  }, [sessionData.sessionId]);

  // Track add to cart
  const trackAddToCart = useCallback((product, size, quantity = 1) => {
    const cartItem = {
      productId: product.id,
      productName: product.name,
      size,
      quantity,
      price: product.price,
      timestamp: new Date()
    };

    setSessionData(prev => ({
      ...prev,
      cartItems: [...prev.cartItems, cartItem]
    }));

    trackEvent('add_to_cart', {
      ...cartItem,
      sessionId: sessionData.sessionId
    });
  }, [sessionData.sessionId]);

  // Track purchase
  const trackPurchase = useCallback((orderData) => {
    const purchaseData = {
      orderId: orderData.orderId,
      totalAmount: orderData.totalAmount,
      items: orderData.items,
      paymentMethod: orderData.paymentMethod,
      sessionId: sessionData.sessionId,
      timestamp: new Date(),
      timeToPurchase: Date.now() - sessionData.startTime.getTime()
    };

    trackEvent('purchase', purchaseData);

    // Update analytics
    setAnalytics(prev => ({
      ...prev,
      completedOrders: prev.completedOrders + 1,
      revenue: prev.revenue + orderData.totalAmount,
      averageOrderValue: (prev.revenue + orderData.totalAmount) / (prev.completedOrders + 1),
      conversionRate: ((prev.completedOrders + 1) / prev.totalConversations) * 100
    }));
  }, [sessionData.sessionId, sessionData.startTime]);

  // Track conversion funnel
  const trackConversionFunnel = useCallback((funnelStep, data = {}) => {
    trackEvent('conversion_funnel', {
      funnelStep,
      sessionId: sessionData.sessionId,
      timestamp: new Date(),
      ...data
    });
  }, [sessionData.sessionId]);

  // Generic event tracking
  const trackEvent = useCallback((eventName, eventData) => {
    // In a real implementation, this would send data to analytics service
    console.log('Analytics Event:', eventName, eventData);
    
    // Simulate sending to analytics service
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', eventName, eventData);
    }

    // Update local analytics state
    setAnalytics(prev => {
      const updated = { ...prev };
      
      switch (eventName) {
        case 'session_start':
          updated.totalConversations += 1;
          updated.activeConversations += 1;
          break;
        case 'session_end':
          updated.activeConversations = Math.max(0, updated.activeConversations - 1);
          break;
        case 'conversation_step':
          if (!updated.conversationSteps[eventData.step]) {
            updated.conversationSteps[eventData.step] = 0;
          }
          updated.conversationSteps[eventData.step] += 1;
          break;
        default:
          break;
      }
      
      return updated;
    });
  }, []);

  // Track user engagement
  const trackEngagement = useCallback((engagementType, data = {}) => {
    trackEvent('user_engagement', {
      engagementType,
      sessionId: sessionData.sessionId,
      timestamp: new Date(),
      ...data
    });
  }, [sessionData.sessionId, trackEvent]);

  // Track performance metrics
  const trackPerformance = useCallback((metricName, value, unit = 'ms') => {
    trackEvent('performance_metric', {
      metricName,
      value,
      unit,
      sessionId: sessionData.sessionId,
      timestamp: new Date()
    });
  }, [sessionData.sessionId, trackEvent]);

  // End session
  const endSession = useCallback(() => {
    const endTime = new Date();
    const totalTime = endTime.getTime() - sessionData.startTime.getTime();

    trackEvent('session_end', {
      sessionId: sessionData.sessionId,
      startTime: sessionData.startTime,
      endTime,
      totalTime,
      stepsCompleted: sessionData.stepsCompleted,
      productsViewed: sessionData.productsViewed.length,
      cartItems: sessionData.cartItems.length,
      finalStep: sessionData.currentStep
    });

    setAnalytics(prev => ({
      ...prev,
      activeConversations: Math.max(0, prev.activeConversations - 1)
    }));
  }, [sessionData, trackEvent]);

  // Get conversion rate by step
  const getConversionRateByStep = useCallback((step) => {
    const stepConversations = analytics.conversationSteps[step] || 0;
    const totalConversations = analytics.totalConversations;
    return totalConversations > 0 ? (stepConversations / totalConversations) * 100 : 0;
  }, [analytics]);

  // Get top performing products
  const getTopProducts = useCallback(() => {
    // This would typically come from your analytics service
    return analytics.topProducts;
  }, [analytics.topProducts]);

  // Initialize session on mount
  useEffect(() => {
    const sessionId = initializeSession();
    
    // Cleanup on unmount
    return () => {
      endSession();
    };
  }, [initializeSession, endSession]);

  return {
    analytics,
    sessionData,
    trackStep,
    trackProductView,
    trackAddToCart,
    trackPurchase,
    trackConversionFunnel,
    trackEngagement,
    trackPerformance,
    trackEvent,
    endSession,
    getConversionRateByStep,
    getTopProducts
  };
};

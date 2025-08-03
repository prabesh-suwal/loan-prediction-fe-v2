import emailjs from '@emailjs/browser';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// EmailJS configuration
const EMAILJS_CONFIG = {
  serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID || 'your_service_id',
  templateId: process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'your_template_id',
  publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'your_public_key'
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.publicKey);

// API endpoints
const endpoints = {
  loanPredict: '/loans',
  adminLogin: '/auth/login',
  getLoans: '/loans',

  getUsers: '/api/v1/users',
  getFeatureWeights: '/api/v1/feature-weights'
};

// Token management
export const tokenManager = {
  getToken: () => localStorage.getItem('adminToken'),
  setToken: (token) => localStorage.setItem('adminToken', token),
  removeToken: () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    localStorage.removeItem('tokenExpiry');
  },
  
  setUserData: (userData) => {
    localStorage.setItem('adminUser', JSON.stringify(userData));
    // Set token expiry (30 minutes from now)
    const expiryTime = new Date().getTime() + (30 * 60 * 1000);
    localStorage.setItem('tokenExpiry', expiryTime.toString());
  },
  
  getUserData: () => {
    const userData = localStorage.getItem('adminUser');
    return userData ? JSON.parse(userData) : null;
  },
  
  isTokenValid: () => {
    const token = tokenManager.getToken();
    const expiry = localStorage.getItem('tokenExpiry');
    
    if (!token || !expiry) return false;
    
    const currentTime = new Date().getTime();
    const expiryTime = parseInt(expiry);
    
    return currentTime < expiryTime;
  },
  
  refreshTokenIfNeeded: async () => {
    const expiry = localStorage.getItem('tokenExpiry');
    if (!expiry) return false;
    
    const currentTime = new Date().getTime();
    const expiryTime = parseInt(expiry);
    const timeUntilExpiry = expiryTime - currentTime;
    
    // Refresh token if it expires in less than 5 minutes
    if (timeUntilExpiry < 5 * 60 * 1000 && timeUntilExpiry > 0) {
      try {
        // You can implement token refresh endpoint if available
        // For now, we'll just extend the current session
        const newExpiryTime = new Date().getTime() + (30 * 60 * 1000);
        localStorage.setItem('tokenExpiry', newExpiryTime.toString());
        return true;
      } catch (error) {
        console.error('Token refresh failed:', error);
        return false;
      }
    }
    
    return true;
  }
};

// Helper function to make API calls
const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      'Accept': 'application/json'
    }
  };

  // Add auth token for protected routes
  const token = tokenManager.getToken();
  if (token && tokenManager.isTokenValid()) {
    defaultOptions.headers.Authorization = `Bearer ${token}`;
  }

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers
    }
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      // Handle token expiry
      if (response.status === 401) {
        tokenManager.removeToken();
        window.location.href = '/admin/login';
        throw new Error('Session expired. Please login again.');
      }
      
      let errorData;
      try {
        errorData = await response.json();
      } catch (e) {
        errorData = { detail: `HTTP error! status: ${response.status}` };
      }
      
      // Handle different error types
      if (response.status === 422) {
        const validationErrors = errorData.detail || [];
        const errorMessages = validationErrors.map(err => 
          `${err.loc?.[err.loc.length - 1] || 'Field'}: ${err.msg}`
        ).join(', ');
        throw new Error(`Validation Error: ${errorMessages}`);
      } else if (response.status === 503) {
        throw new Error('Service temporarily unavailable. Please try again later.');
      } else if (response.status === 500) {
        throw new Error('Internal server error. Please contact support.');
      } else {
        throw new Error(errorData.error?.message || errorData.detail || `HTTP error! status: ${response.status}`);
      }
    }
    
    return await response.json();
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
};

// Admin authentication
export const adminLogin = async (credentials) => {
  try {
    // Create form data for x-www-form-urlencoded
    const formData = new URLSearchParams();
    formData.append('username', credentials.username);
    formData.append('password', credentials.password);

    const response = await fetch(`${API_BASE_URL}${endpoints.adminLogin}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json'
      },
      body: formData
    });

    if (!response.ok) {
      const errorData = await response.json();
      if (response.status === 401) {
        throw new Error('Invalid username or password');
      }
      throw new Error(errorData.error?.message || 'Login failed');
    }

    const data = await response.json();
    
    // Store token and user data
    tokenManager.setToken(data.access_token);
    tokenManager.setUserData({
      user_id: data.user_id,
      role: data.role,
      username: credentials.username
    });

    return {
      success: true,
      user: {
        user_id: data.user_id,
        role: data.role,
        username: credentials.username
      },
      token: data.access_token
    };
  } catch (error) {
    console.error('Admin login failed:', error);
    throw error;
  }
};

// Admin logout
export const adminLogout = () => {
  tokenManager.removeToken();
  window.location.href = '/admin/login';
};

// Get current admin user
export const getCurrentAdmin = () => {
  return tokenManager.getUserData();
};

// Check if admin is authenticated
export const isAdminAuthenticated = () => {
  return tokenManager.isTokenValid();
};

// Get loans list for admin
export const getLoans = async (params = {}) => {
  try {
    await tokenManager.refreshTokenIfNeeded();
    
    const queryParams = new URLSearchParams();
    
    // Add pagination params
    if (params.page) queryParams.append('page', params.page);
    if (params.page_size) queryParams.append('page_size', params.page_size);
    
    // Add filter params
    if (params.name) queryParams.append('name', params.name);
    if (params.email) queryParams.append('email', params.email);
    if (params.status) queryParams.append('status', params.status);
    if (params.approved !== undefined) queryParams.append('approved', params.approved);
    if (params.risk_category) queryParams.append('risk_category', params.risk_category);
    if (params.credit_score_min) queryParams.append('credit_score_min', params.credit_score_min);
    if (params.credit_score_max) queryParams.append('credit_score_max', params.credit_score_max);
    if (params.loan_amount_min) queryParams.append('loan_amount_min', params.loan_amount_min);
    if (params.loan_amount_max) queryParams.append('loan_amount_max', params.loan_amount_max);
    
    // Add sorting params
    if (params.sort_by) queryParams.append('sort_by', params.sort_by);
    if (params.sort_order) queryParams.append('sort_order', params.sort_order);
    
    console.log('Making API call to:', `${API_BASE_URL}${endpoints.getLoans}?${queryParams}`);
    
    const response = await apiCall(`${endpoints.getLoans}?${queryParams}`);
    console.log('Raw API response:', response);
    
    // Transform the response to match frontend expectations
    const transformedResponse = {
      items: response.data || [], // The actual loans are in 'data' property
      total: response.pagination?.total_count || 0,
      page: response.pagination?.page || 1,
      page_size: response.pagination?.page_size || 20,
      total_pages: response.pagination?.total_pages || 0,
      has_next: response.pagination?.has_next || false,
      has_previous: response.pagination?.has_previous || false,
      summary: response.summary || {}
    };
    
    console.log('Transformed response:', transformedResponse);
    return transformedResponse;
    
  } catch (error) {
    console.error('Failed to fetch loans:', error);
    throw error; // Don't return mock data, let the component handle the error
  }
};

// Get single loan application details
export const getLoanById = async (loanId) => {
  try {
    await tokenManager.refreshTokenIfNeeded();
    console.log('Fetching loan details for ID:', loanId);
    
    const response = await apiCall(`${endpoints.getLoans}/${loanId}`);
    console.log('Loan detail response:', response);
    
    return response;
  } catch (error) {
    console.error('Failed to fetch loan details:', error);
    throw error;
  }
};

// Get users list for admin
export const getUsers = async (filters = {}) => {
  try {
    await tokenManager.refreshTokenIfNeeded();
    const queryParams = new URLSearchParams(filters);
    return await apiCall(`${endpoints.getUsers}?${queryParams}`);
  } catch (error) {
    console.error('Failed to fetch users:', error);
    throw new Error('Unable to fetch users. Please try again.');
  }
};

// Get feature weights for admin
export const getFeatureWeights = async () => {
  try {
    await tokenManager.refreshTokenIfNeeded();
    return await apiCall(endpoints.getFeatureWeights);
  } catch (error) {
    console.error('Failed to fetch feature weights:', error);
    throw new Error('Unable to fetch feature weights. Please try again.');
  }
};

// Update feature weights
export const updateFeatureWeights = async (weights) => {
  try {
    await tokenManager.refreshTokenIfNeeded();
    return await apiCall(endpoints.getFeatureWeights, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(weights)
    });
  } catch (error) {
    console.error('Failed to update feature weights:', error);
    throw error;
  }
};

// [Previous email and loan application functions remain the same...]

// Email service function
export const sendLoanDecisionEmail = async (customerData, loanResult) => {
  try {
    const emailParams = {
      to_name: customerData.full_name || customerData.name || 'Valued Customer',
      to_email: customerData.email,
      application_id: loanResult.application_id,
      loan_decision: loanResult.loan_decision,
      decision_text: loanResult.loan_decision === 'Yes' ? 'APPROVED' : 'REJECTED',
      loan_amount: `₹${(parseFloat(customerData.loan_amount) * 1000).toLocaleString()}`,
      suggested_amount: loanResult.suggested_loan_amount ? `₹${Math.round(loanResult.suggested_loan_amount).toLocaleString()}` : 'To be determined',
      risk_category: loanResult.risk_category || 'Medium',
      risk_score: loanResult.risk_score || 50,
      confidence_score: `${Math.round((loanResult.confidence_score || 0.5) * 100)}%`,
      justification: loanResult.justification || 'Application processed successfully.',
      positive_factors: (loanResult.key_positive_factors && loanResult.key_positive_factors.length > 0) 
        ? loanResult.key_positive_factors.join(', ') 
        : 'Profile assessment completed',
      risk_factors: (loanResult.key_risk_factors && loanResult.key_risk_factors.length > 0) 
        ? loanResult.key_risk_factors.join(', ') 
        : 'No significant risk factors identified',
      debt_to_income_ratio: `${Math.round((loanResult.debt_to_income_ratio || 0) * 100)}%`,
      company_name: 'LoanPro',
      support_email: 'support@loanpro.com',
      support_phone: '1800-123-4567',
      application_date: new Date().toLocaleDateString('en-IN'),
      next_steps: loanResult.loan_decision === 'Yes' 
        ? 'Our team will contact you within 24 hours to proceed with documentation and final approval.'
        : 'Please review the recommendations and improve your profile before reapplying.'
    };

    console.log('Sending email with params:', emailParams);

    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      emailParams
    );

    console.log('Email sent successfully:', response);
    return { success: true, message: 'Email sent successfully' };
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error.message };
  }
};

// Transform backend response to frontend format
const transformBackendResponse = (backendResponse, originalFormData) => {
  const prediction = backendResponse.prediction_result;
  const explanation = prediction.explanation;
  
  const applicationId = `LOAN_${new Date().toISOString().slice(0,10).replace(/-/g, '')}_${backendResponse.id || Math.random().toString(36).substr(2, 8).toUpperCase()}`;
  
  return {
    application_id: applicationId,
    loan_decision: prediction.approved ? 'Yes' : 'No',
    risk_score: Math.round(prediction.risk_score || 50),
    risk_category: prediction.risk_score <= 30 ? 'Low' : prediction.risk_score <= 60 ? 'Medium' : 'High',
    justification: explanation.detailed_explanation || 'Application processed successfully.',
    recommendation: prediction.approved ? 'Approve' : 'Reject',
    confidence_score: prediction.confidence_score || 0.5,
    key_risk_factors: prediction.prediction_details?.risk_factors || [],
    key_positive_factors: prediction.prediction_details?.positive_factors || [],
    suggested_loan_amount: prediction.approved ? 
      (originalFormData.loan_amount * 1000) : 
      Math.round((originalFormData.loan_amount * 1000) * 0.7),
    debt_to_income_ratio: prediction.prediction_details?.feature_analysis?.expense_to_income_ratio ? 
      (prediction.prediction_details.feature_analysis.expense_to_income_ratio / 100) : 
      0.3,
    credit_risk_score: prediction.prediction_details?.score_breakdown?.credit_score_component || 25,
    income_risk_score: prediction.prediction_details?.score_breakdown?.income_stability_component || 25,
    employment_risk_score: prediction.prediction_details?.score_breakdown?.employment_component || 25,
    recommended_interest_rate: prediction.recommended_interest_rate || 12.0,
    conditions: prediction.conditions || [],
    next_steps: explanation.next_steps || [],
    decision_summary: explanation.decision_summary || '',
    recommendations: explanation.recommendations || [],
    backend_response: backendResponse
  };
};

// Transform form data to exact API format
const transformFormDataToAPI = (formData) => {
  return {
    name: formData.full_name,
    email: formData.email,
    gender: formData.gender,
    married: formData.married,
    dependents: parseInt(formData.dependents) || 0,
    education: formData.education,
    age: parseInt(formData.age) || 25,
    children: parseInt(formData.children) || 0,
    self_employed: formData.self_employed,
    employment_type: formData.employment_type || "Salaried",
    years_in_current_job: parseFloat(formData.years_in_current_job) || 2.0,
    employer_category: formData.employer_category || "B",
    industry: formData.industry || "Others",
    spouse_employed: Boolean(formData.spouse_employed),
    applicant_income: parseFloat(formData.applicant_income) || 0,
    coapplicant_income: parseFloat(formData.coapplicant_income) || 0,
    monthly_expenses: parseFloat(formData.monthly_expenses) || 0,
    other_emis: parseFloat(formData.other_emis) || 0,
    loan_amount: parseFloat(formData.loan_amount) * 1000 || 0,
    loan_amount_term: parseFloat(formData.loan_amount_term) || 360,
    loan_purpose: formData.loan_purpose || "Personal",
    requested_interest_rate: formData.requested_interest_rate ? parseFloat(formData.requested_interest_rate) : undefined,
    credit_score: parseInt(formData.credit_score) || 650,
    credit_history: parseInt(formData.credit_history) || 1,
    no_of_credit_cards: parseInt(formData.no_of_credit_cards) || 1,
    loan_default_history: parseInt(formData.loan_default_history) || 0,
    avg_payment_delay_days: parseFloat(formData.avg_payment_delay_days) || 0,
    has_vehicle: Boolean(formData.has_vehicle),
    has_life_insurance: Boolean(formData.has_life_insurance),
    property_area: formData.property_area,
    bank_account_type: formData.bank_account_type || "Savings",
    bank_balance: parseFloat(formData.bank_balance) || 50000,
    savings_score: parseFloat(formData.savings_score) || 10.0,
    collateral_type: formData.collateral_type || "None",
    collateral_value: parseFloat(formData.collateral_value) || 0,
    city_tier: formData.city_tier || "Tier-2",
    pincode: formData.pincode || "110001",
    region_default_rate: parseFloat(formData.region_default_rate) || 5.0
  };
};

// Loan application submission
export const submitLoanApplication = async (formData) => {
  try {
    console.log('Original form data:', formData);
    const apiData = transformFormDataToAPI(formData);
    console.log('Transformed API data:', apiData);
    
    const backendResponse = await apiCall('/api/v1/loans/predict', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(apiData)
    });
    
    console.log('Backend response:', backendResponse);
    const loanResult = transformBackendResponse(backendResponse, apiData);
    console.log('Transformed loan result:', loanResult);
    
    if (formData.email && formData.full_name) {
      console.log('Sending email notification...');
      const emailResult = await sendLoanDecisionEmail(formData, loanResult);
      loanResult.emailSent = emailResult.success;
      loanResult.emailError = emailResult.error;
    }
    
    return loanResult;
    
  } catch (error) {
    console.error('Loan application submission failed:', error);
    if (error.message.includes('fetch')) {
      throw new Error('Unable to connect to loan processing service. Please check if the backend server is running or try again later.');
    }
    throw new Error(`Loan application failed: ${error.message}`);
  }
};

// Test API connection
export const testAPIConnection = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });
    return response.ok;
  } catch (error) {
    console.error('API connection test failed:', error);
    return false;
  }
};

export default {
  submitLoanApplication,
  sendLoanDecisionEmail,
  adminLogin,
  adminLogout,
  getCurrentAdmin,
  isAdminAuthenticated,
  getLoans,
  getLoanById,
  getUsers,
  getFeatureWeights,
  updateFeatureWeights,
  testAPIConnection,
  tokenManager
};
export const formSteps = [
 {
   id: 1,
   title: "Basic Demographics",
   description: "Please provide your basic demographic details for loan assessment",
   fields: [
    {
       name: "name",
       label: "Full Name",
       type: "text",
       required: true,
       pattern: "^[A-Za-z][A-Za-z' -]{1,98}[A-Za-z]$",
       defaultValue: "Prabesh Suwal",
       placeholder: "Enter your full name"
     },
     {
       name: "email",
       label: "Email Address",
       type: "text",
       required: true,
       pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$",
       defaultValue: "kaalsuwal20@gmail.com",
       placeholder: "Enter your email address"
     },
     {
       name: "gender",
       label: "Gender",
       type: "select",
       required: true,
       options: [
         { value: "Male", label: "Male" },
         { value: "Female", label: "Female" }
       ]
     },
     {
       name: "married",
       label: "Marital Status",
       type: "select",
       required: true,
       options: [
         { value: "Yes", label: "Married" },
         { value: "No", label: "Single" }
       ]
     },
     {
       name: "dependents",
       label: "Number of Dependents",
       type: "number",
       required: true,
       min: 0,
       max: 10
     },
     {
       name: "education",
       label: "Education Level",
       type: "select",
       required: true,
       options: [
         { value: "Graduate", label: "Graduate" },
         { value: "Not Graduate", label: "Not Graduate" }
       ]
     },
     {
       name: "age",
       label: "Age",
       type: "number",
       required: true,
       min: 18,
       max: 80
     },
     {
       name: "children",
       label: "Number of Children",
       type: "number",
       required: false,
       min: 0,
       max: 10,
       defaultValue: 0
     }
   ]
 },
 {
   id: 2,
   title: "Employment & Stability",
   description: "Tell us about your employment and work stability",
   fields: [
     {
       name: "self_employed",
       label: "Are you self-employed?",
       type: "select",
       required: true,
       options: [
         { value: "Yes", label: "Yes" },
         { value: "No", label: "No" }
       ]
     },
     {
       name: "employment_type",
       label: "Employment Type",
       type: "select",
       required: false,
       defaultValue: "Salaried",
       options: [
         { value: "Salaried", label: "Salaried" },
         { value: "Self-Employed", label: "Self-Employed" },
         { value: "Government", label: "Government" },
         { value: "Freelancer", label: "Freelancer" },
         { value: "Business Owner", label: "Business Owner" }
       ]
     },
     {
       name: "years_in_current_job",
       label: "Years in Current Job",
       type: "number",
       required: false,
       min: 0,
       max: 50,
       step: 0.1,
       defaultValue: 2.0
     },
     {
       name: "employer_category",
       label: "Employer Category",
       type: "select",
       required: false,
       defaultValue: "B",
       options: [
         { value: "A", label: "Category A" },
         { value: "B", label: "Category B" },
         { value: "C", label: "Category C" },
         { value: "SME", label: "SME" },
         { value: "MNC", label: "MNC" }
       ]
     },
     {
       name: "industry",
       label: "Industry",
       type: "select",
       required: false,
       defaultValue: "Others",
       options: [
         { value: "Finance", label: "Finance" },
         { value: "IT", label: "Information Technology" },
         { value: "Healthcare", label: "Healthcare" },
         { value: "Retail", label: "Retail" },
         { value: "Manufacturing", label: "Manufacturing" },
         { value: "Government", label: "Government" },
         { value: "Education", label: "Education" },
         { value: "Others", label: "Others" }
       ]
     },
     {
       name: "spouse_employed",
       label: "Is your spouse employed?",
       type: "checkbox",
       required: false,
       defaultValue: false
     }
   ]
 },
 {
   id: 3,
   title: "Financial Information",
   description: "Provide your financial details for loan evaluation",
   fields: [
     {
       name: "applicant_income",
       label: "Monthly Income (₹)",
       type: "number",
       required: true,
       min: 1
     },
     {
       name: "coapplicant_income",
       label: "Co-applicant Monthly Income (₹)",
       type: "number",
       required: false,
       min: 0,
       defaultValue: 0
     },
     {
       name: "monthly_expenses",
       label: "Monthly Expenses (₹)",
       type: "number",
       required: true,
       min: 0
     },
     {
       name: "other_emis",
       label: "Other EMI Obligations (₹)",
       type: "number",
       required: false,
       min: 0,
       defaultValue: 0
     }
   ]
 },
 {
   id: 4,
   title: "Loan Details",
   description: "Specify your loan requirements and preferences",
   fields: [
     {
       name: "loan_amount",
       label: "Loan Amount (₹ in thousands)",
       type: "number",
       required: true,
       min: 1
     },
     {
       name: "loan_amount_term",
       label: "Loan Term (months)",
       type: "number",
       required: true,
       min: 1
     },
     {
       name: "loan_purpose",
       label: "Loan Purpose",
       type: "select",
       required: false,
       defaultValue: "Personal",
       options: [
         { value: "Home", label: "Home" },
         { value: "Personal", label: "Personal" },
         { value: "Education", label: "Education" },
         { value: "Business", label: "Business" },
         { value: "Vehicle", label: "Vehicle" },
         { value: "Medical", label: "Medical" },
         { value: "Others", label: "Others" }
       ]
     },
     {
       name: "requested_interest_rate",
       label: "Requested Interest Rate (%)",
       type: "number",
       required: false,
       min: 5.0,
       max: 30.0,
       step: 0.1
     }
   ]
 },
 {
   id: 5,
   title: "Credit Profile",
   description: "Share your credit history and financial track record",
   fields: [
     {
       name: "credit_score",
       label: "Credit Score",
       type: "number",
       required: false,
       min: 300,
       max: 850,
       defaultValue: 650
     },
     {
       name: "credit_history",
       label: "Credit History",
       type: "select",
       required: true,
       options: [
         { value: 1, label: "Good Credit History" },
         { value: 0, label: "Poor Credit History" }
       ]
     },
     {
       name: "no_of_credit_cards",
       label: "Number of Credit Cards",
       type: "number",
       required: false,
       min: 0,
       max: 20,
       defaultValue: 1
     },
     {
       name: "loan_default_history",
       label: "Past Loan Defaults Count",
       type: "number",
       required: false,
       min: 0,
       max: 10,
       defaultValue: 0
     },
     {
       name: "avg_payment_delay_days",
       label: "Average Payment Delay (days)",
       type: "number",
       required: false,
       min: 0,
       max: 365,
       step: 0.1,
       defaultValue: 0
     }
   ]
 },
 {
   id: 6,
   title: "Assets & Lifestyle",
   description: "Information about your assets and lifestyle",
   fields: [
     {
       name: "has_vehicle",
       label: "Do you own a vehicle?",
       type: "checkbox",
       required: false,
       defaultValue: false
     },
     {
       name: "has_life_insurance",
       label: "Do you have life insurance?",
       type: "checkbox",
       required: false,
       defaultValue: false
     },
     {
       name: "property_area",
       label: "Property Area Type",
       type: "select",
       required: true,
       options: [
         { value: "Urban", label: "Urban" },
         { value: "Semiurban", label: "Semi-urban" },
         { value: "Rural", label: "Rural" }
       ]
     }
   ]
 },
 {
   id: 7,
   title: "Banking Information",
   description: "Your banking relationship and financial behavior",
   fields: [
     {
       name: "bank_account_type",
       label: "Bank Account Type",
       type: "select",
       required: false,
       defaultValue: "Savings",
       options: [
         { value: "Basic", label: "Basic" },
         { value: "Savings", label: "Savings" },
         { value: "Premium", label: "Premium" },
         { value: "Current", label: "Current" }
       ]
     },
     {
       name: "bank_balance",
       label: "Current Bank Balance (₹)",
       type: "number",
       required: false,
       min: 0,
       defaultValue: 50000
     },
     {
       name: "savings_score",
       label: "Savings Rate (%)",
       type: "number",
       required: false,
       min: 0,
       max: 100,
       step: 0.1,
       defaultValue: 10.0
     }
   ]
 },
 {
   id: 8,
   title: "Collateral Information",
   description: "Details about any collateral you can provide",
   fields: [
     {
       name: "collateral_type",
       label: "Collateral Type",
       type: "select",
       required: false,
       defaultValue: "None",
       options: [
         { value: "Property", label: "Property" },
         { value: "Vehicle", label: "Vehicle" },
         { value: "Fixed Deposit", label: "Fixed Deposit" },
         { value: "None", label: "None" }
       ]
     },
     {
       name: "collateral_value",
       label: "Collateral Value (₹)",
       type: "number",
       required: false,
       min: 0,
       defaultValue: 0
     }
   ]
 },
 {
   id: 9,
   title: "Geographic Information",
   description: "Location and regional information for risk assessment",
   fields: [
     {
       name: "city_tier",
       label: "City Tier",
       type: "select",
       required: false,
       defaultValue: "Tier-2",
       options: [
         { value: "Tier-1", label: "Tier-1 (Major Metro Cities)" },
         { value: "Tier-2", label: "Tier-2 (State Capitals)" },
         { value: "Tier-3", label: "Tier-3 (Smaller Cities)" }
       ]
     },
     {
       name: "pincode",
       label: "Area Pincode",
       type: "text",
       required: false,
       pattern: "^[0-9]{6}$",
       defaultValue: "110001",
       placeholder: "Enter 6-digit pincode"
     },
     {
       name: "region_default_rate",
       label: "Regional Default Rate (%)",
       type: "number",
       required: false,
       min: 0,
       max: 100,
       step: 0.1,
       defaultValue: 5.0,
       placeholder: "Historical default rate in your region"
     }
   ]
 }
];

export default formSteps;
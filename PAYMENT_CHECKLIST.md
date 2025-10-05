# Payment Integration Checklist

## ✅ **Pre-Setup Verification**

- [ ] **Stripe Account Created**
  - [ ] Have Stripe publishable key (`pk_test_...`)
  - [ ] Have Stripe secret key (`sk_test_...`)

- [ ] **Environment Variables Set**
  - [ ] `.env.local` file created
  - [ ] `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` set
  - [ ] `STRIPE_SECRET_KEY` set

## 🧪 **Testing Setup**

### **Google Pay Testing:**
- [ ] **Chrome Browser** (version 60+)
- [ ] **Test card added** to Chrome payment methods
  - [ ] Card: `4242424242424242`
  - [ ] "Use Google Pay" option checked
- [ ] **HTTPS connection** (or localhost for development)

### **Apple Pay Testing:**
- [ ] **Safari Browser** (version 11+)
- [ ] **Test card added** to Apple Wallet
  - [ ] Card: `4242424242424242`
- [ ] **HTTPS connection** (or localhost for development)

## 🔍 **Verification Steps**

### **1. Check Environment Variables:**
Open browser console and look for:
```
🔑 Stripe Key Check: {
  hasKey: true,
  keyPrefix: "pk_test",
  isTest: true
}
```

### **2. Check Payment Methods:**
In browser console, look for:
```
🔍 Payment method availability result: {
  applePay: true,    // ✅ Apple Pay available
  googlePay: true,   // ✅ Google Pay available
  link: true         // ✅ Stripe Link available
}
```

### **3. Check UI:**
- [ ] Express Checkout button appears on checkout page
- [ ] Button shows available payment methods
- [ ] Clicking button opens payment popup

### **4. Test Payment Flow:**
- [ ] Click Express Checkout button
- [ ] Apple Pay/Google Pay popup opens
- [ ] Select test card
- [ ] Complete payment
- [ ] Redirects to success page

## 🐛 **Common Issues & Solutions**

### **Express Checkout Not Showing:**
- [ ] Check environment variables are set
- [ ] Verify Stripe keys are valid
- [ ] Ensure you're on HTTPS (or localhost)
- [ ] Add test cards to browser/device wallet

### **Payment Methods Not Available:**
- [ ] **Google Pay:** Add cards to Chrome payment methods
- [ ] **Apple Pay:** Add cards to Apple Wallet
- [ ] **Both:** Use supported browsers (Chrome/Safari)

### **Payment Fails:**
- [ ] Use valid test cards
- [ ] Check browser console for errors
- [ ] Verify API routes are working
- [ ] Check Stripe dashboard for payment status

## 🚀 **Production Checklist**

### **Before Going Live:**
- [ ] **Switch to live Stripe keys**
- [ ] **Register domain** with Stripe for Apple Pay/Google Pay
- [ ] **Upload Apple Pay certificate** (if using Apple Pay)
- [ ] **Test on production domain** with HTTPS
- [ ] **Verify payment processing** works end-to-end

### **Domain Requirements:**
- [ ] **HTTPS enabled** on production domain
- [ ] **Domain registered** in Stripe dashboard
- [ ] **Apple Pay domain verification** completed
- [ ] **Google Pay domain verification** completed

## 📱 **Mobile Testing**

### **Android:**
- [ ] Add cards to Google Pay app
- [ ] Use Chrome mobile browser
- [ ] Test payment flow

### **iOS:**
- [ ] Add cards to Apple Wallet
- [ ] Use Safari mobile browser
- [ ] Test payment flow

## ✅ **Success Indicators**

When everything is working:
- [ ] Express Checkout button appears
- [ ] Console shows available payment methods
- [ ] Payment popup opens correctly
- [ ] Payment completes successfully
- [ ] User is redirected to success page
- [ ] Payment appears in Stripe dashboard

---

**Need Help?** Check the detailed setup guide in `PAYMENT_SETUP_GUIDE.md` 
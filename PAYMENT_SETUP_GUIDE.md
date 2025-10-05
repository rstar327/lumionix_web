# Google Pay & Apple Pay Setup Guide

## ✅ **Current Status: Fixed & Ready for Setup**

The Google Pay and Apple Pay integration has been **fixed** and is now properly configured. Here's what you need to do to make it work:

---

## 🚀 **Step 1: Environment Variables Setup**

### **Required Environment Variables:**

Create a `.env.local` file in your project root with:

```env
# Stripe Keys (Required)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_... # Your Stripe publishable key
STRIPE_SECRET_KEY=sk_test_... # Your Stripe secret key

# Optional: For production
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

### **How to Get Stripe Keys:**

1. **Go to [Stripe Dashboard](https://dashboard.stripe.com/)**
2. **Navigate to Developers → API Keys**
3. **Copy your publishable and secret keys**
4. **Use test keys for development, live keys for production**

---

## 🌐 **Step 2: Domain Registration (Production Only)**

### **For Google Pay:**
1. **Stripe Dashboard → Settings → Payment methods**
2. **Enable Google Pay**
3. **Add your domain** (e.g., `yourdomain.com`)

### **For Apple Pay:**
1. **Stripe Dashboard → Settings → Payment methods**
2. **Enable Apple Pay**
3. **Add your domain** (e.g., `yourdomain.com`)
4. **Download Apple Pay certificate** and upload it

---

## 🧪 **Step 3: Testing Setup**

### **For Google Pay Testing:**

1. **Add Test Card to Chrome:**
   - Open Chrome Settings → Autofill and passwords → Payment methods
   - Click "Add" and use test card: `4242424242424242`
   - **Important:** Check "Use Google Pay" option

2. **Alternative - Add to Google Account:**
   - Visit [pay.google.com](https://pay.google.com)
   - Add the test card: `4242424242424242`

### **For Apple Pay Testing:**

1. **Add Test Card to Apple Wallet:**
   - Open Wallet app on iPhone/Mac
   - Tap "+" to add card
   - Use test card: `4242424242424242`

2. **Test on Safari:**
   - Must use Safari browser (not Chrome)
   - Must be on HTTPS (or localhost for development)

---

## 🔍 **Step 4: Testing Your Integration**

### **What to Look For:**

**In Browser Console:**
```
🔍 Payment method availability result: {
  applePay: true,    // ✅ Apple Pay available
  googlePay: true,   // ✅ Google Pay available
  link: true         // ✅ Stripe Link available
}
```

**On Your Checkout Page:**
- ✅ Express Checkout button should be visible
- ✅ Should show available payment methods
- ✅ Clicking should open Apple Pay/Google Pay popup

### **Test Cards:**
- **Visa:** `4242424242424242`
- **Mastercard:** `5555555555554444`
- **American Express:** `378282246310005`

---

## 🐛 **Troubleshooting**

### **If Express Checkout Doesn't Show:**

1. **Check Environment Variables:**
   ```bash
   # Should show in browser console:
   🔑 Stripe Key Check: {
     hasKey: true,
     keyPrefix: "pk_test",
     isTest: true
   }
   ```

2. **Check Browser Support:**
   - **Google Pay:** Chrome 60+, Edge 79+
   - **Apple Pay:** Safari 11+ on Mac/iOS
   - **HTTPS Required** (except localhost for development)

3. **Check Payment Methods:**
   - **Google Pay:** Must have cards saved in Chrome/Google Pay
   - **Apple Pay:** Must have cards in Apple Wallet

### **Common Issues:**

**"No payment methods available"**
- Add test cards to browser/device wallet
- Test on supported browser
- Check if on HTTPS

**"PaymentRequest not supported"**
- Use Chrome/Safari/Edge
- Ensure HTTPS connection
- Check browser version

**"Stripe not loaded"**
- Check environment variables
- Verify Stripe key format
- Check network connection

---

## 📱 **Mobile Testing**

### **Android:**
1. Add cards to Google Pay app
2. Use Chrome mobile browser
3. Should show Google Pay button

### **iOS:**
1. Add cards to Apple Wallet
2. Use Safari browser
3. Should show Apple Pay button

---

## 🚀 **Production Deployment**

### **Vercel/Netlify:**
1. **Set environment variables** in dashboard
2. **Enable HTTPS** (automatic on most platforms)
3. **Register domain** with Stripe for Apple Pay/Google Pay

### **Domain Requirements:**
- **HTTPS required** for production
- **Domain must be registered** with Stripe
- **Apple Pay certificate** must be uploaded

---

## ✅ **Success Indicators**

When everything is working correctly:

1. **Express Checkout button appears** on checkout page
2. **Console shows available methods:**
   ```
   ✅ Payment methods available: ["applePay", "googlePay", "link"]
   🎯 Available methods: ["Apple Pay", "Google Pay", "Link"]
   ```
3. **Clicking button opens** Apple Pay/Google Pay popup
4. **Payment completes successfully** with test cards
5. **Redirects to success page** after payment

---

## 🔧 **What Was Fixed**

1. ✅ **Added Apple Pay configuration** to PaymentRequest
2. ✅ **Updated payment method types** to include `apple_pay` and `google_pay`
3. ✅ **Enhanced debugging** for both payment methods
4. ✅ **Improved fallback UI** when Express Checkout isn't available
5. ✅ **Better error handling** and user guidance

---

## 📞 **Need Help?**

If you're still having issues:

1. **Check browser console** for detailed error messages
2. **Verify environment variables** are set correctly
3. **Test with different browsers/devices**
4. **Ensure you have test cards** added to your payment methods
5. **Check if you're on HTTPS** (required for production)

The integration is now **properly configured** and should work once you follow these setup steps! 
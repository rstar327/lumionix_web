# Google Pay Setup Guide

## 🚀 Quick Setup for Testing

### **Step 1: Add Test Card to Chrome**

1. **Open Chrome Settings**
   - Click the three dots menu (⋮) in the top right
   - Select "Settings"

2. **Navigate to Payment Methods**
   - Click "Autofill and passwords" in the left sidebar
   - Click "Payment methods"

3. **Add a Test Card**
   - Click "Add" button
   - Use this test card: `4242424242424242`
   - Expiry: Any future date (e.g., 12/25)
   - CVC: Any 3 digits (e.g., 123)
   - **Important**: Check "Use Google Pay" option

### **Step 2: Alternative - Add to Google Account**

1. **Visit Google Pay**
   - Go to [pay.google.com](https://pay.google.com)
   - Sign in with your Google account

2. **Add Payment Method**
   - Click "Add payment method"
   - Add the test card: `4242424242424242`

### **Step 3: Test on Your Site**

1. **Refresh your checkout page**
2. **Check browser console** for debug info
3. **Look for "Google Pay"** in available methods
4. **Click the Express Checkout button**

## 🔍 Debug Information

### **What to Look For:**

**In Browser Console:**
```
🔍 Payment method availability result: {
  googlePay: true,
  link: true
}
```

**On the Page:**
- Should show "Available: Google Pay, Link"
- Express Checkout button should be visible

### **If Google Pay Still Doesn't Show:**

1. **Check Chrome Version** (needs Chrome 60+)
2. **Verify HTTPS** (required for PaymentRequest API)
3. **Clear Chrome Cache** and try again
4. **Test in Incognito Mode** with fresh payment methods

## 🧪 Test Cards

Use these Stripe test cards:

- **Visa**: `4242424242424242`
- **Mastercard**: `5555555555554444`
- **American Express**: `378282246310005`

## 🎯 Expected Behavior

**With Google Pay Enabled:**
- ✅ Express Checkout button shows
- ✅ Clicking opens Google Pay popup
- ✅ Can complete test payment
- ✅ Redirects to success page

**Without Google Pay:**
- ✅ Shows Link Pay as fallback
- ✅ Shows "How to Enable Google Pay" helper
- ✅ Still works for payment processing

## 🐛 Troubleshooting

**If you only see Link:**
1. Add cards to Chrome payment methods
2. Enable "Use Google Pay" for each card
3. Check if you're on HTTPS
4. Try different browser/device

**If nothing shows:**
1. Check environment variables
2. Verify Stripe keys are valid
3. Check browser console for errors
4. Test on supported browser (Chrome/Safari/Edge)

## 📱 Mobile Testing

**Android:**
- Add cards to Google Pay app
- Use Chrome mobile browser
- Should show Google Pay button

**iOS:**
- Add cards to Apple Wallet
- Use Safari browser
- Should show Apple Pay button

---

**Need Help?** Check the debug component on your checkout page for detailed information about what's working and what's not! 
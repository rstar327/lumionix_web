# Express Checkout Troubleshooting Guide

## Common Issues & Solutions

### 1. **Express Checkout Not Showing Up**

**Possible Causes:**
- ❌ **No saved payment methods** on device
- ❌ **Not using HTTPS** (required for PaymentRequest API)
- ❌ **Unsupported browser/device**
- ❌ **Stripe keys not configured**
- ❌ **PaymentRequest API not supported**

**Debug Steps:**
1. Check browser console for errors
2. Verify Stripe keys are set in `.env.local`:
   ```
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   ```
3. Ensure you're on HTTPS (localhost works for development)
4. Check if you have saved payment methods:
   - **Chrome**: Add a card to Chrome's payment methods
   - **Safari**: Add a card to Apple Wallet
   - **Mobile**: Add cards to device wallet

### 2. **PaymentRequest API Requirements**

**Browser Support:**
- ✅ **Chrome 60+** (Google Pay, Link)
- ✅ **Safari 11+** (Apple Pay)
- ✅ **Edge 79+** (Google Pay, Link)
- ❌ **Firefox** (Limited support)

**Device Requirements:**
- **Desktop**: Must have saved payment methods in browser
- **Mobile**: Must have cards in device wallet
- **HTTPS**: Required in production (localhost works in dev)

### 3. **Testing Express Checkout**

**For Development:**
1. Use test cards in your browser's payment methods
2. Test on different browsers/devices
3. Check the debug component output

**Test Cards:**
- **Visa**: 4242424242424242
- **Mastercard**: 5555555555554444
- **American Express**: 378282246310005

### 4. **Environment Variables**

**Required for Express Checkout:**
```env
# Frontend (public)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Backend (private)
STRIPE_SECRET_KEY=sk_test_...
```

**Check if keys are loaded:**
- Look for "🔑 Stripe Key Check" in browser console
- Should show `hasKey: true` and `isTest: true` for test mode

### 5. **Debug Component**

The `StripeDebug` component shows:
- ✅ Stripe loaded successfully
- ✅ HTTPS connection
- ✅ PaymentRequest API support
- ✅ Available payment methods

**If debug shows issues:**
- Check environment variables
- Verify HTTPS in production
- Test on supported browser/device
- Add payment methods to browser/device

### 6. **Fallback Options**

If Express Checkout doesn't work:
1. **Show fallback message** (already implemented)
2. **Add traditional card form** (next step)
3. **Use Stripe Checkout** (redirect option)

### 7. **Production Deployment**

**Vercel/Netlify:**
- Environment variables must be set in dashboard
- Domain must be registered with Stripe
- HTTPS is automatically enabled

**Domain Registration:**
- Add your domain in Stripe Dashboard
- Required for Apple Pay/Google Pay

### 8. **Common Error Messages**

**"No payment methods available"**
- Add cards to browser/device wallet
- Test on supported browser

**"PaymentRequest not supported"**
- Use supported browser (Chrome, Safari, Edge)
- Ensure HTTPS connection

**"Stripe not loaded"**
- Check environment variables
- Verify Stripe key format

## Quick Fix Checklist

- [ ] Environment variables set correctly
- [ ] Using HTTPS (or localhost for dev)
- [ ] Testing on supported browser
- [ ] Have saved payment methods
- [ ] Check browser console for errors
- [ ] Verify Stripe keys are valid
- [ ] Domain registered with Stripe (production)

## Next Steps

If Express Checkout still doesn't work:
1. **Add traditional card form** as fallback
2. **Implement Stripe Checkout** as alternative
3. **Use payment links** for simple payments 
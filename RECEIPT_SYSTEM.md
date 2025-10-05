# Receipt System Documentation

## Overview
This project now includes a pixel-perfect HTML-based receipt generation system using html2pdf.js for high-quality PDF exports with dynamic images.

## Components

### 1. ReceiptTemplate.js
Located at `src/components/ReceiptTemplate.js`

**Main Functions:**
- `generateReceiptHTML(order, shortOrderId, getProductName, getProductImage)` - Generates the complete HTML structure for the receipt
- `getShippingCost(country)` - Calculates shipping cost based on country
- `getCardLast4(order)` - Extracts card last 4 digits from order data
- `formatOrderDate(dateString)` - Formats order date for display

**Features:**
- Pixel-perfect design matching the provided mockup
- A4 format with proper margins and spacing
- **Dynamic LUMIONIX logo** from assets folder
- **Dynamic payment method images** (Visa, Mastercard, Amex) based on card type
- **Dynamic product images** for each purchased item
- Responsive grid layout for customer/payment/shipping details
- Professional footer with company branding
- Blue accent bar at the bottom

### 2. Success Page Integration
Located at `src/app/checkout/success/page.js`

**Key Functions:**
- `downloadReceipt()` - Main function that generates and downloads the PDF
- `downloadReceiptOld()` - Backup of the original jsPDF implementation
- `getProductImage(item)` - Returns the correct product image path
- `getProductName(item)` - Returns the formatted product name

## Technical Details

### Dependencies
- `html2pdf.js` - For HTML to PDF conversion
- `Tailwind CSS` - For styling (inline styles used for PDF compatibility)

### Dynamic Images

#### 1. Logo
- **Source**: `/assets/LUMIONIX_Logo_Thin_Dark.png`
- **Size**: 24px height, auto width
- **Usage**: Replaces text-based logo in header

#### 2. Payment Method Images
- **Visa**: `/assets/payment/visa.svg`
- **Mastercard**: `/assets/payment/mastercard.svg`
- **American Express**: `/assets/payment/amex.svg`
- **Size**: 32px × 20px
- **Logic**: Automatically selected based on `order.payment_method_details.card.brand`

#### 3. Product Images
- **KOMET Products**:
  - Trigger: `/assets/products/komet/cart/Cart_Trigger_1.webp`
  - Receiver: `/assets/products/komet/cart/Cart_Receiver_1.webp`
  - Basic Bundle: `/assets/products/komet/cart/Cart_Bundle_Basic.webp`
  - Essential Bundle: `/assets/products/komet/cart/Cart_Bundle_Essential.webp`
  - Ultimate Bundle: `/assets/products/komet/cart/Cart_Bundle_Ultimate.webp`
- **Cable Products**:
  - USB Type-C: `/assets/products/komet/cart/Cart_Cable_USB_Type-C.webp`
  - USB Mini-B 5-Pin: `/assets/products/komet/cart/Cart_Cable_USB_Mini-B_5-Pin.webp`
  - USB Mini-B 8-Pin: `/assets/products/komet/cart/Cart_Cable_USB_Mini-B_8-Pin.webp`
  - USB Micro-B: `/assets/products/komet/cart/Cart_Cable_USB_Micro-B.webp`
  - USB 3.0 Micro-B: `/assets/products/komet/cart/Cart_Cable_USB3.0_Micro-B.webp`
- **Size**: 50px × 50px with border and background
- **Logic**: Automatically selected based on `item.product_handle` and `item.metadata.type`

### PDF Configuration
```javascript
const opt = {
  margin: [0, 0, 0, 0],
  filename: `receipt-${shortOrderId(order?.id)}.pdf`,
  image: { type: 'jpeg', quality: 1.0 },
  html2canvas: { 
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: '#ffffff',
    logging: false,
    letterRendering: true
  },
  jsPDF: { 
    unit: 'mm', 
    format: 'a4', 
    orientation: 'portrait',
    compress: true
  }
};
```

### Dynamic Data Mapping
The receipt automatically populates with:
- Order ID and timestamp
- Customer email and billing information
- **Dynamic payment method image and card details**
- Shipping address
- **Dynamic product images, names, quantities, and prices**
- Price breakdown (subtotal, shipping, discount, total)
- Company branding and contact information

## Design Features

### Layout Structure
1. **Header** - LUMIONIX logo and order details with status badge
2. **Confirmation Message** - Personalized greeting and status
3. **Customer Information** - Three-column layout for customer, payment, and shipping
4. **Product List** - Items with **dynamic images**, names, quantities, and prices
5. **Price Summary** - Detailed breakdown of costs
6. **Footer** - Thank you message and company information
7. **Accent Bar** - Blue bar at the bottom for visual appeal

### Styling
- Clean, professional design
- Consistent typography (Helvetica/Arial)
- Proper spacing and alignment
- Color scheme: Black text, gray accents, blue highlights, yellow status badge
- Print-optimized layout
- **Pixel-perfect image sizing and positioning**

## Usage

### For Users
1. Complete a purchase
2. Navigate to the success page
3. Click "Download PDF receipt" button
4. PDF will be automatically generated with **all dynamic images** and downloaded

### For Developers
1. Import the template: `import { generateReceiptHTML } from "../../../components/ReceiptTemplate"`
2. Use the function: `generateReceiptHTML(order, shortOrderId, getProductName, getProductImage)`
3. Configure html2pdf options as needed
4. Generate PDF: `await html2pdf().set(opt).from(receiptElement).save()`

## Maintenance

### Adding New Payment Methods
1. Add the payment method image to `/assets/payment/`
2. Update the `getPaymentMethodImage()` function in `ReceiptTemplate.js`
3. Test with different card types

### Adding New Product Images
1. Add the product image to `/assets/products/komet/cart/`
2. Update the `getProductImage()` function in the success page
3. Ensure proper metadata mapping

### Modifying Design
1. Edit the inline styles in the HTML template
2. Test PDF generation to ensure layout integrity
3. Update documentation if needed

### Troubleshooting
- If PDF generation fails, check browser console for errors
- Ensure all required order data is present
- Verify html2pdf.js is properly installed
- Check that all images and assets are accessible
- **Verify image paths are correct and images exist**

## Backup System
The original jsPDF implementation is preserved as `downloadReceiptOld()` for fallback purposes.

## Future Enhancements
- Add QR codes for order tracking
- Add multiple language support
- Implement email receipt functionality
- Add custom branding options
- **Add more payment method support**
- **Add product image fallbacks** 
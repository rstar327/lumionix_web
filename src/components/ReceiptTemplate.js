// Receipt Template Component for PDF Generation
// This component generates the HTML structure for the receipt that will be converted to PDF

// Helper function to get payment method image based on card brand
const getPaymentMethodImage = (brand) => {
  if (!brand) return '/assets/payment/visa.svg';
  const b = brand.toLowerCase();
  if (b.includes('master')) return '/assets/payment/mastercard.svg';
  if (b.includes('amex') || b.includes('american')) return '/assets/payment/amex.svg';
  return '/assets/payment/visa.svg';
};

export const generateReceiptHTML = (order, shortOrderId, getProductName, getProductImage) => {
  // Debug: Log the entire order object to see its structure
  console.log('🔍 Full Order Object:', order);
  console.log('🔍 Order Object Keys:', Object.keys(order || {}));
  
  // Debug: Log discount-related properties to help identify the correct property name
  console.log('🔍 Discount Debug - Order object discount properties:', {
    discount_amount: order?.discount_amount,
    discount: order?.discount,
    discount_total: order?.discount_total,
    total_discount: order?.total_discount,
    discount_value: order?.discount_value,
    discountAmount: order?.discountAmount,
    discountTotal: order?.discountTotal,
    total_amount: order?.total_amount,
    subtotal: order?.customer_products?.reduce((sum, item) => sum + (item.unit_price * item.quantity), 0)
  });

  // Calculate items per page based on available space
  // Page height: 297mm, Padding: 25mm top + 25mm bottom = 50mm total
  // Available content space: 297mm - 50mm = 247mm
  // Each product item: ~20mm height + 4mm margin = 24mm per item
  // Header space (first page): ~80mm, Header space (subsequent pages): ~20mm
  // Footer space (last page): ~60mm
  // For first page: (247mm - 80mm - 60mm) / 24mm = ~4 items
  // For subsequent pages: (247mm - 20mm) / 24mm = ~9 items
  // For last page: (247mm - 20mm - 60mm) / 24mm = ~6 items
  // Using more realistic estimate to fit more content per page
  const itemsPerPage = 6; // Increased to fit more items per page
  const products = order?.customer_products || [];
  const totalPages = Math.ceil(products.length / itemsPerPage);

  // Generate pages
  let pagesHTML = '';
  
  for (let pageNum = 0; pageNum < totalPages; pageNum++) {
    const startIndex = pageNum * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, products.length);
    const pageProducts = products.slice(startIndex, endIndex);
    const isFirstPage = pageNum === 0;
    const isLastPage = pageNum === totalPages - 1;

    pagesHTML += `
      <div class="page" style="width: 210mm; height: 297mm; padding: 25mm 20mm 25mm 20mm; box-sizing: border-box; background: white; overflow: hidden;">
        
        ${isFirstPage ? `
          <!-- Header Section (First Page Only) -->
          <div class="flex justify-between items-start mb-8">
            <!-- Logo -->
            <a href="https://main.d27chn4kpnw0w3.amplifyapp.com" target="_blank">
              <div class="flex-shrink-0">
                <img src="/assets/LUMIONIX_Logo_Thin_Dark.png" alt="LUMIONIX" style="height: 24px; width: auto; object-fit: contain; margin-top: 8px">
              </div>
            </a>
            
            <!-- Order Details & Status -->
            <div class="text-right">
              <div class="text-sm font-bold text-black mb-1" style="font-size: 16px; font-weight: 500;">
                Order ID: <a href="https://main.d27chn4kpnw0w3.amplifyapp.com/checkout/success?o_id=${order?.stripe_payment_intent ? order.stripe_payment_intent.substring(3, 11).toUpperCase() : ''}" target="_blank" style="hover:color: #3498DB; hover:cursor: pointer; text-decoration: none;">${shortOrderId(order?.id)}</a>
              </div>
              <div class="text-xs text-[#999EA1] mb-2" style="font-size: 12px; color: #6B7280;">
                ${new Date(order?.created_at).toLocaleDateString('en-US', { 
                  weekday: 'short', 
                  month: 'short', 
                  day: '2-digit', 
                  year: 'numeric' 
                })} - ${new Date(order?.created_at).toLocaleTimeString('en-US', { 
                  hour: '2-digit', 
                  minute: '2-digit',
                  hour12: false 
                })}
              </div>
              <h1 style="font-size: 18px; margin-top: -10px; color: #FFCC00; font-weight: 800;">Processing</h1>
            </div>
          </div>

          <!-- Order Confirmation Message (First Page Only) -->
          <div class="mb-10 mt-[-20px]">
            <h1 class="text-xl font-bold text-[#3E4F59] mb-0" style="font-size: 22px; font-weight: 900; margin-bottom: 3px;">Your Order Confirmed!</h1>
            <p class="text-sm text-[#3E4F59]" style="font-size: 17px; font-weight: 700; margin-top: 12px;">Hi ${order?.billing_address?.firstName || 'Customer'},</p>
            <p class="text-md text-[#3E4F59]" style="font-size: 17px; font-weight: 500; margin-top: 5px;">Your order is under processing, we will notify you once it's shipped.</p>
          </div>

          <!-- Separator Line -->
          <div style="border-top: 1px solid #3498DB; margin-top: 30px; margin-bottom: 10px;"></div>

          <!-- Customer, Payment, and Shipping Details (First Page Only) -->
          <div class="grid grid-cols-3 gap-8 mb-6" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 32px; margin-bottom: 24px;">
            <!-- Customer -->
            <div>
              <h3 class="text-xs font-bold text-gray-500 mb-1" style="font-size: 12px; font-weight: 700; color: #6B7280; margin-bottom: 4px;">Customer</h3>
              <p class="text-sm text-[#3E4F59]" style="font-size: 14px;">Contact: ${order?.customer_email || ''}</p>
            </div>
            
            <!-- Payment -->
            <div>
              <h3 class="text-xs font-bold text-gray-500 mb-1" style="font-size: 12px; font-weight: 700; color: #6B7280; margin-bottom: 4px;">Payment</h3>
              <div class="flex flex-col items-start">
                <div>
                  <img src="${getPaymentMethodImage(order?.payment_method_details?.card?.brand)}" alt="Payment Method" style="width: 45px; height: 28px; margin-right: 8px; object-fit: contain; margin-top:10px;">
                </div>
                <div class="text-sm text-[#3E4F59]" style="font-size: 14px;">
                  Ending in ${order?.payment_method_details?.card?.last4 || order?.card_last4 || order?.payment_details?.last4 || '****'}
                </div>
              </div>
            </div>
            
            <!-- Shipping Address -->
            <div>
              <h3 class="text-xs font-bold text-gray-500 mb-1" style="font-size: 12px; font-weight: 700; color: #6B7280; margin-bottom: 4px;">Shipping Address</h3>
              <div class="text-sm text-[#3E4F59]" style="font-size: 14px;">
                <p style="margin: 0 0 2px 0;">${order?.shipping_address?.firstName || ''} ${order?.shipping_address?.lastName || ''}</p>
                ${order?.shipping_address?.company ? `<p style="margin: 0 0 2px 0;">${order.shipping_address.company}</p>` : ''}
                <p style="margin: 0 0 2px 0;">${order?.shipping_address?.address || ''}</p>
                ${order?.shipping_address?.apartment ? `<p style="margin: 0 0 2px 0;">${order.shipping_address.apartment}</p>` : ''}
                <p style="margin: 0 0 2px 0;">${order?.shipping_address?.city || ''}, ${order?.shipping_address?.state || ''} ${order?.shipping_address?.postalCode || ''}</p>
                <p style="margin: 0 0 2px 0;">${order?.shipping_address?.country || ''}</p>
                <p style="margin: 0;">${order?.shipping_address?.phone || ''}</p>
              </div>
            </div>
          </div>

          <!-- Separator Line -->
          <div style="border-top: 1px solid #3498DB; margin-top: 10px; margin-bottom: 10px;"></div>
        ` : `
          <!-- No header for subsequent pages - removed logo and order ID -->
        `}
        
        <!-- Product List -->
        <div class="my-6" style="margin-top: ${isFirstPage ? '20px' : '0px'}; margin-bottom: 30px;">
          ${pageProducts.map(item => `
            <div class="flex items-start mb-4" style="display: flex; align-items: flex-start; margin-bottom: 20px;">
              <div class="flex-shrink-0" style="width: 80px; height: 80px; margin-right: 12px; display: flex; justify-content:center; align-items:center; border: 1px solid #D1D5DB; background-color: white; border-radius: 7px; object-fit: contain; background-color: #F8F9FA; flex-shrink: 0;">
                <img src="${getProductImage(item)}" alt="${getProductName(item)}" style="width: 80px; height: 80px; object-fit: contain; background-color: #F8F9FA; flex-shrink: 0;">
              </div>
              <div class="flex-1" style="flex: 1;">
                <div class="font-bold text-[#3E4F59]" style="font-size: 14px; font-weight: 500; margin-bottom: 8px;">${getProductName(item)}</div>
                <div class="text-gray-500" style="font-size: 14px; margin-top: 5px; color: #6B7280;">Qty: ${item.quantity} pcs</div>
              </div>
              <div class="font-bold text-[#3E4F59] text-right" style="font-size: 14px; font-weight: 500; text-align: right;">
                $${(item.unit_price * item.quantity).toFixed(2)}
              </div>
            </div>
          `).join('')}
        </div>
        
        ${isLastPage ? `
          <!-- Separator Line -->
          <div style="border-top: 1px solid #3498DB; margin-top: 20px; margin-bottom: 20px;"></div>

          <!-- Price Summary (Last Page Only) -->
          <div style="padding-top: 20px; margin-bottom: 40px; width:300px; margin-left:auto;">
            <div class="flex justify-between mb-2" style="display: flex; justify-content: space-between; align-items: start; font-size: 14px; margin-bottom: 8px;">
              <span class="text-gray-500" style="color: #6B7280;">Subtotal</span>
              <span class="text-[#3E4F59]">$${order?.customer_products?.reduce((t, i) => t + (i.unit_price * i.quantity), 0).toFixed(2)}</span>
            </div>
            
            <div class="flex justify-between text-sm mb-2" style="display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 8px;">
              <span class="text-gray-500" style="color: #6B7280;">Shipping Fee</span>
              <span class="text-[#3E4F59]">$${(() => {
                const country = order?.shipping_address?.country;
                const shippingRates = { US: 10, CA: 15, AU: 22, NZ: 22, default: 25 };
                const shippingCost = shippingRates[country] || shippingRates.default;
                return shippingCost.toFixed(2);
              })()}</span>
            </div>
            
            <div class="flex justify-between text-sm mb-8" style="display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 16px;">
              <span class="text-gray-500" style="color: #6B7280;">Discount</span>
              <span class="text-[#3E4F59]">-$${(() => {
                const possibleDiscounts = {
                  discount_amount: order?.discount_amount,
                  discount: order?.discount,
                  discount_total: order?.discount_total,
                  total_discount: order?.total_discount,
                  discount_value: order?.discount_value,
                  discountAmount: order?.discountAmount,
                  discountTotal: order?.discountTotal
                };
                
                console.log('🔍 All possible discount values:', possibleDiscounts);
                
                const discount = Object.values(possibleDiscounts).find(val => 
                  val !== null && val !== undefined && val !== 0 && !isNaN(parseFloat(val))
                );
                
                console.log('🔍 Selected discount value:', discount);
                
                const finalValue = discount ? parseFloat(discount).toFixed(2) : '0.00';
                console.log('🔍 Final discount value being displayed:', finalValue);
                
                return finalValue;
              })()}</span>
            </div>
            
            <div class="border-t border-b border-gray-300" style="border-top: 1px solid #3498DB; border-bottom: 1px solid #3498DB; padding-bottom: 14px; text:left;">
              <div class="flex justify-between" style="display: flex; justify-content: space-between;">
                <span class="font-bold text-[#3E4F59]" style="font-weight: 700; font-size: 14px;">Total</span>
                <span class="font-bold text-[#3E4F59]" style="font-weight: 700; font-size: 14px;">$${order?.total_amount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <!-- Footer (Last Page Only) -->
          <div class="mt-auto" style="margin-top: 40px;">
            <div class="flex justify-between items-end" style="display: flex; justify-content: space-between; align-items: flex-end;">
              <div>
                <p class="text-sm mb-1" style="font-size: 16px; color: black; margin-bottom: 4px;">Thank you for shopping with us!</p>
                <p class="text-sm font-bold text-blue-500 mb-1" style="font-size: 18px; font-weight: 700; color: black; margin-bottom: 4px;">Team, Lumionix.</p>
                <a class="text-xs text-gray-600" style="font-size: 12px; color: #6B7280;" href="https://www.lumionix.com/">www.lumionix.com</a>
              </div>
              <div class="text-right">
                <p class="text-xs text-gray-500" style="font-size: 12px; color: #6B7280;">Need help with your purchase?</p>
                <a class="text-xs text-[#3498DB]" style="font-size: 12px; color: #3498DB;" href="https://main.d27chn4kpnw0w3.amplifyapp.com/contact">Contact us</a>
              </div>
            </div>
          </div>

          <!-- Bottom Blue Bar (Last Page Only) -->
          <div class="w-full h-1 bg-[#3498DB] mt-6" style="width: 100%; height: 4px; background-color: #3498DB; margin-top: 40px; margin-bottom: 0;"></div>
        ` : ''}
      </div>
    `;
  }

  return `
    <div id="receipt-container" class="bg-white text-[#3E4F59]" style="width: 210mm;">
      ${pagesHTML}
    </div>
  `;
};

// Helper function to get shipping cost based on country
export const getShippingCost = (country) => {
  const shippingRates = { US: 10, CA: 15, AU: 22, NZ: 22, default: 25 };
  const shippingCost = shippingRates[country] || shippingRates.default;
  return shippingCost.toFixed(2);
};

// Helper function to get card last 4 digits
export const getCardLast4 = (order) => {
  return order?.payment_method_details?.card?.last4 || 
         order?.card_last4 || 
         order?.payment_details?.last4 || 
         '****';
};

// Helper function to format order date
export const formatOrderDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: '2-digit', 
    year: 'numeric' 
  }) + ' - ' + date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  });
};

// Test function to verify receipt template works
export const testReceiptTemplate = () => {
  const sampleOrder = {
    id: 'test-order-123456789',
    created_at: new Date().toISOString(),
    customer_email: 'test@example.com',
    billing_address: { firstName: 'John', lastName: 'Doe' },
    shipping_address: {
      firstName: 'John',
      lastName: 'Doe',
      address: '123 Test Street',
      city: 'Test City',
      state: 'TS',
      postalCode: '12345',
      country: 'US',
      phone: '+1234567890'
    },
    payment_method_details: {
      card: { last4: '4242', brand: 'mastercard' }
    },
    customer_products: [
      {
        product_handle: 'komet-trigger',
        variant_title: 'Trigger',
        quantity: 1,
        unit_price: 100.00
      },
      {
        product_handle: 'camera-cable',
        variant_title: 'USB-Type-C',
        quantity: 2,
        unit_price: 12.00,
        metadata: { type: 'USB-Type-C' }
      }
    ],
    total_amount: 124.00,
    discount_amount: 0.00
  };

  const shortOrderId = (id) => id ? id.substring(0, 8).toUpperCase() : '--------';
  const getProductName = (item) => {
    if (item.product_handle === 'camera-cable') {
      return 'USB Type-C to Type-C';
    }
    return 'KOMET Camera Trigger | ' + (item.variant_title === 'Trigger' ? 'KOMET-TR' : item.variant_title);
  };
  
  const getProductImage = (item) => {
    if (item.product_handle === 'camera-cable') {
      return '/assets/products/komet/cart/Cart_Cable_USB_Type-C.webp';
    }
    return '/assets/products/komet/cart/Cart_Trigger_1.webp';
  };

  return generateReceiptHTML(sampleOrder, shortOrderId, getProductName, getProductImage);
}; 
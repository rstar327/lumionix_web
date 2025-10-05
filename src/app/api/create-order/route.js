import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error("❌ Supabase env vars missing");
      return NextResponse.json({ error: "Supabase config is missing" }, { status: 500 });
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    const body = await req.json();

    console.log('📦 Creating order with data:', {
      stripe_payment_intent: body.stripe_payment_intent,
      customer_email: body.customer_email,
      customer_name: body.customer_name,
      customer_phone: body.customer_phone,
      total_amount: body.total_amount,
    });

    const {
      user_id = null,
      cart = {},
      total_amount = 0,
      shipping_address = {},
      billing_address = {},
      customer_email = '',
      customer_name = '',
      customer_phone = '',
      stripe_payment_intent = '',
      status = 'pending',
      payment_status = 'pending',
    } = body;

    if (!stripe_payment_intent) {
      return NextResponse.json({ error: "Payment intent ID is required" }, { status: 400 });
    }

    if (!customer_email) {
      return NextResponse.json({ error: "Customer email is required" }, { status: 400 });
    }

    if (total_amount <= 0) {
      return NextResponse.json({ error: "Valid total amount is required" }, { status: 400 });
    }

    // Extract discount information from cart
    const discount_amount = cart?.discount_total || 0;
    const discount_code = cart?.discount_code || null;
    const discount_type = cart?.discount_type || null;
    const discount_value = cart?.discount_value || 0;

    // Create order data without discount fields first (in case they don't exist in DB)
    const orderData = {
      user_id,
      customer_products: JSON.stringify(cart.items || []),
      total_amount,
      shipping_address: JSON.stringify(shipping_address),
      billing_address: JSON.stringify(billing_address),
      customer_email,
      customer_name,
      customer_phone,
      stripe_payment_intent,
      stripe_session_id: stripe_payment_intent,
      status,
      payment_status,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Add discount fields to order data
    orderData.discount_amount = discount_amount;
    orderData.discount_code = discount_code;
    orderData.discount_type = discount_type;
    orderData.discount_value = discount_value;

    console.log('💾 Inserting order data into database:', {
      user_id: orderData.user_id,
      customer_name: orderData.customer_name,
      customer_phone: orderData.customer_phone,
      customer_email: orderData.customer_email,
      stripe_payment_intent: orderData.stripe_payment_intent,
      total_amount: orderData.total_amount,
      discount_amount: discount_amount,
      discount_code: discount_code,
      discount_type: discount_type,
      discount_value: discount_value,
    });

    const { data, error } = await supabase
      .from('orders')
      .insert([orderData])
      .select()
      .single();

    if (error) {
      console.error('❌ Database error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.log('✅ Order created successfully:', data);
    return NextResponse.json({ order: data });

  } catch (err) {
    console.error('❌ Order creation error:', err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}



// import { NextResponse } from 'next/server';
// import { createClient } from '@supabase/supabase-js';
// import { v4 as uuidv4 } from 'uuid';

// const supabase = createClient(
//   process.env.NEXT_PUBLIC_SUPABASE_URL,
//   process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
// );

// export async function POST(req) {
//   try {
//     // Check if request has a body
//     if (!req.body) {
//       return NextResponse.json(
//         { error: "Request body is required" },
//         { status: 400 }
//       );
//     }

//     const body = await req.json();
//     console.log('📦 Creating order with data:', {
//       stripe_payment_intent: body.stripe_payment_intent,
//       customer_email: body.customer_email,
//       total_amount: body.total_amount,
//     });
    
//     const {
//       user_id = null, // Use null for guest users
//       cart = {},
//       total_amount = 0,
//       shipping_address = {},
//       billing_address = {},
//       customer_email = '',
//       stripe_payment_intent = '',
//       status = 'pending',
//       payment_status = 'pending',
//     } = body;

//     // Validate required fields
//     if (!stripe_payment_intent) {
//       return NextResponse.json(
//         { error: "Payment intent ID is required" },
//         { status: 400 }
//       );
//     }

//     if (!customer_email) {
//       return NextResponse.json(
//         { error: "Customer email is required" },
//         { status: 400 }
//       );
//     }

//     if (total_amount <= 0) {
//       return NextResponse.json(
//         { error: "Valid total amount is required" },
//         { status: 400 }
//       );
//     }

//     // Use null for guest users (no UUID generation needed)
//     const finalUserId = user_id;

//     const orderData = {
//       user_id: finalUserId,
//       customer_products: JSON.stringify(cart.items || []),
//       total_amount,
//       shipping_address: JSON.stringify(shipping_address),
//       billing_address: JSON.stringify(billing_address),
//       customer_email,
//       stripe_payment_intent,
//       stripe_session_id: stripe_payment_intent, // Use payment intent ID as session ID
//       status,
//       payment_status,
//       created_at: new Date().toISOString(),
//       updated_at: new Date().toISOString(),
//     };

//     console.log('💾 Inserting order into database:', {
//       user_id: orderData.user_id,
//       stripe_payment_intent: orderData.stripe_payment_intent,
//       stripe_session_id: orderData.stripe_session_id,
//       customer_email: orderData.customer_email,
//       total_amount: orderData.total_amount,
//     });

//     const { data, error } = await supabase
//       .from('orders')
//       .insert([orderData])
//       .select()
//       .single();

//     if (error) {
//       console.error('❌ Database error:', error);
//       return NextResponse.json({ error: error.message }, { status: 500 });
//     }

//     console.log('✅ Order created successfully:', data);
//     return NextResponse.json({ order: data });
//   } catch (err) {
//     console.error('❌ Order creation error:', err);
//     return NextResponse.json({ error: err.message }, { status: 500 });
//   }
// } 
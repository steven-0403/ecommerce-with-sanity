import { NextRequest, NextResponse } from "next/server"

export const runtime = "edge"

// Get user orders
export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token")?.value
    
    if (!token) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      )
    }

    const user = await verifyToken(token)
    if (!user) {
      return NextResponse.json(
        { error: "Invalid token" },
        { status: 401 }
      )
    }

    const orders = await getUserOrders(user.userId)
    
    return NextResponse.json({
      success: true,
      orders,
    })
  } catch (error) {
    console.error("Get orders error:", error)
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    )
  }
}

// Create new order
export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token")?.value
    
    if (!token) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      )
    }

    const user = await verifyToken(token)
    if (!user) {
      return NextResponse.json(
        { error: "Invalid token" },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { items, shippingAddress, paymentMethod } = body

    // Validate order data
    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Order items are required" },
        { status: 400 }
      )
    }

    if (!shippingAddress || !paymentMethod) {
      return NextResponse.json(
        { error: "Shipping address and payment method are required" },
        { status: 400 }
      )
    }

    // Calculate totals
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const tax = subtotal * 0.08 // 8% tax
    const shipping = subtotal > 50 ? 0 : 9.99 // Free shipping over $50
    const total = subtotal + tax + shipping

    // Process payment
    const paymentResult = await processPayment({
      amount: total,
      paymentMethod,
      customerEmail: user.email,
    })

    if (!paymentResult.success) {
      return NextResponse.json(
        { error: "Payment failed", details: paymentResult.error },
        { status: 400 }
      )
    }

    // Create order in database
    const order = await createOrder({
      userId: user.userId,
      items,
      subtotal,
      tax,
      shipping,
      total,
      shippingAddress,
      paymentMethod,
      paymentIntentId: paymentResult.paymentIntentId,
    })

    // Send confirmation email
    await sendOrderConfirmationEmail(user.email, order)

    // Update inventory
    await updateInventory(items)

    return NextResponse.json({
      success: true,
      order,
      message: "Order created successfully",
    }, { status: 201 })

  } catch (error) {
    console.error("Create order error:", error)
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    )
  }
}

// Backend helper functions
async function verifyToken(token: string) {
  try {
    const payload = JSON.parse(atob(token))
    return payload
  } catch {
    return null
  }
}

async function getUserOrders(userId: string) {
  // Mock orders (replace with database query)
  return [
    {
      id: "order_1",
      userId,
      status: "delivered",
      items: [
        {
          id: "item_1",
          productId: "1",
          name: "Premium Wireless Headphones",
          price: 299.99,
          quantity: 1,
          image: "/products/headphones.jpg",
        },
      ],
      subtotal: 299.99,
      tax: 24.00,
      shipping: 0,
      total: 323.99,
      createdAt: new Date("2024-01-15").toISOString(),
      trackingNumber: "1Z999AA1234567890",
    },
  ]
}

async function processPayment(paymentData: any) {
  // Stripe payment processing simulation
  try {
    // In real app: create Stripe PaymentIntent
    const paymentIntent = {
      id: "pi_" + Math.random().toString(36).substr(2, 9),
      status: "succeeded",
      amount: Math.round(paymentData.amount * 100), // Convert to cents
    }

    return {
      success: true,
      paymentIntentId: paymentIntent.id,
    }
  } catch (error) {
    return {
      success: false,
      error: "Payment processing failed",
    }
  }
}

async function createOrder(orderData: any) {
  // Create order in database
  const order = {
    id: "order_" + Math.random().toString(36).substr(2, 9),
    ...orderData,
    status: "confirmed",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  // In real app: save to database
  // await db.order.create({ data: order })

  return order
}

async function sendOrderConfirmationEmail(email: string, order: any) {
  // Email service integration (Resend, SendGrid, etc.)
  console.log(`Sending confirmation email to ${email} for order ${order.id}`)
  
  // In real app: send actual email
  // await emailService.send({
  //   to: email,
  //   template: "order-confirmation",
  //   data: order,
  // })
}

async function updateInventory(items: any[]) {
  // Update product inventory
  for (const item of items) {
    console.log(`Updating inventory for product ${item.productId}: -${item.quantity}`)
    
    // In real app: update database
    // await db.product.update({
    //   where: { id: item.productId },
    //   data: { stockQuantity: { decrement: item.quantity } }
    // })
  }
} 
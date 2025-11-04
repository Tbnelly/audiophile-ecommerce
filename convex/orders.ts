import { mutation } from "./_generated/server";
import { v } from "convex/values";
import { Resend } from "resend";

export const createOrder = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    address: v.string(),
    zipCode: v.string(),
    city: v.string(),
    country: v.string(),
    paymentMethod: v.string(),
    items: v.array(
      v.object({
        id: v.number(),
        name: v.string(),
        price: v.number(),
        quantity: v.number(),
        image: v.optional(v.string()),
      })
    ),
    total: v.number(),
  },
  handler: async (ctx, args) => {
    // 1. Save order to Convex DB
    const savedOrder = await ctx.db.insert("orders", {
      ...args,
      createdAt: Date.now(),
    });
    const orderId = savedOrder.toString();

    // 2. Send email directly
    try {
      if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) {
        throw new Error("Missing Resend API key or from email");
      }

      const resend = new Resend(process.env.RESEND_API_KEY);

      await resend.emails.send({
        from: process.env.EMAIL_FROM,
        to: args.email,
        subject: `Order Confirmation #${orderId}`,
        html: `
          <p>Hi ${args.name},</p>
          <p>Thank you for your order #${orderId}!</p>
          <p>Total: $${args.total}</p>
          <p>We will notify you when your items ship.</p>
        `,
      });

      console.log("✅ Email sent successfully");
    } catch (err) {
      console.error("❌ Failed to send email:", err);
    }

    return savedOrder;
  },
});

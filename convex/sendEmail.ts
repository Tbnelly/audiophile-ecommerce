// convex/sendEmail.ts
import { action } from "./_generated/server";
import { v } from "convex/values";
import { Resend } from "resend";

/**
 * Action: sendOrderEmail
 * Sends an order confirmation email to a customer or admin.
 *
 * Usage:
 * await sendOrderEmail({
 *   to: order.customerEmail,
 *   subject: "Your Order Confirmation",
 *   html: `<p>Thanks for your order #${order._id}!</p>`,
 * });
 */
export const sendOrderEmail = action({
  args: {
    to: v.string(),
    subject: v.string(),
    html: v.string(),
  },
  handler: async (_, args) => {
    // Ensure API key and from address exist
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY not set in environment!");
      throw new Error("Missing Resend API key");
    }
    if (!process.env.EMAIL_FROM) {
      console.error("EMAIL_FROM not set in environment!");
      throw new Error("Missing from email");
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    try {
      const response = await resend.emails.send({
        from: process.env.EMAIL_FROM,
        to: args.to,
        subject: args.subject,
        html: args.html,
      });

      console.log("✅ Email sent successfully:", response);
      return { success: true, data: response };
    } catch (err) {
      console.error("❌ Failed to send email:", err);
      return { success: false, error: (err as Error).message };
    }
  },
});

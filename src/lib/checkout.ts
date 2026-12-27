import { apiFetch } from "@/lib/api-fetch";

type CheckoutResult = { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string };
type CheckoutOptions = {
  key: string;
  order_id: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  prefill: { email?: string };
  handler: (result: CheckoutResult) => void;
  modal: { ondismiss: () => void };
};
declare global {
  interface Window {
    Razorpay?: new (options: CheckoutOptions) => { open: () => void };
  }
}

const SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

/** Razorpay's script is only loaded when someone actually buys. */
function loadRazorpay(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      reject(new Error("Could not load the payment window. Check your connection."));
    };
    document.body.appendChild(script);
  });
}

async function post(path: string, body: unknown) {
  const res = await apiFetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Please try again in a moment.");
  return data;
}

/** "cancelled" when the window is closed; "pending" when the server cannot confirm yet. */
export async function buyPlan(plan: string, planName: string, email?: string) {
  const [order] = await Promise.all([post("/api/payments/order", { plan }), loadRazorpay()]);
  return new Promise<"paid" | "pending" | "cancelled">((resolve) => {
    new window.Razorpay!({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amount,
      currency: "INR",
      name: "Btechverse",
      description: planName,
      prefill: { email },
      // Money may already be taken here, so a failed check is "pending", never "failed".
      handler: (result) =>
        post("/api/payments/verify", result).then(
          (data) => resolve(data.status === "paid" ? "paid" : "pending"),
          () => resolve("pending"),
        ),
      modal: { ondismiss: () => resolve("cancelled") },
    }).open();
  });
}

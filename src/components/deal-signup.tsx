import Link from "next/link";
import { KIT_FORM_ID } from "@/lib/site";

export default function DealSignup({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  if (!KIT_FORM_ID) return null;
  const Heading = heading;

  return (
    <div className="signup-card">
      <div>
        <Heading>Cheap flights from New York, by email.</Heading>
        <p>Get a short email when we find a fare worth sharing. We show the price, the dates and what a bag costs. It&apos;s free.</p>
      </div>
      <form action={`https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`} method="post">
        <label htmlFor="deal-email">Email address</label>
        <div className="signup-row">
          <input id="deal-email" name="email_address" type="email" autoComplete="email" required placeholder="you@example.com" />
          <button type="submit">Get free alerts</button>
        </div>
        <p className="signup-note">By signing up, you agree to receive flight deals and travel tips from Flystead. Emails may include links that earn us a commission. Unsubscribe anytime. <Link href="/privacy">Privacy</Link></p>
      </form>
    </div>
  );
}

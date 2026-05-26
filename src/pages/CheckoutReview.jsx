import { ArrowLeft } from "lucide-react";

import Navbar from "../components/Navbar";
import BillingForm from "../components/BillingForm";
import OrderSummary from "../components/OrderSummary";

function CheckoutReview() {
  return (
    <div>
      <Navbar />

      <div className="mx-auto mt-5 max-w-[1180px] overflow-hidden px-4">
        {/* Back Button */}
        <button className="mb-5 flex items-center gap-2 text-sm text-gray-500 hover:text-black">
          <ArrowLeft size={16} />
          Back to plans
        </button>

        {/* Main Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
          <BillingForm />

          <OrderSummary />
        </div>
      </div>
    </div>
  );
}

export default CheckoutReview;

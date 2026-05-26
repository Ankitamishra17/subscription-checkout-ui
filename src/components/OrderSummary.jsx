import Card from "./Card";
import WalletBalance from "./WalletBalance";
import CouponSection from "./CouponSection";
import { FaRegArrowAltCircleUp } from "react-icons/fa";

function OrderSummary() {
  return (
    <Card>
      {/* Heading */}
      <h1 className="mb-5 text-[24px] font-bold">Order Summary</h1>

      {/* Selected Plan */}
      <div className="mb-5 flex justify-between rounded-2xl border p-5">
        <div>
          <h2 className="font-bold text-[#111827] sm:text-[20px] md:text-[30px] lg:text-[30px]">
            ₹4,999
            <span className="text-sm font-normal text-[#6b7280]">/month</span>
          </h2>

          <p className="text-sm text-[#6b7280]">Includes 5000 credits/mo.</p>
        </div>

        <div>
          <p className="text-xs font-bold text-[#1977f2]">SELECTED PLAN</p>

          <h3 className="text-xl font-bold text-[#111827]">Startup</h3>
        </div>
      </div>

      {/* Upgrade Card */}
      <button className="mb-5 flex w-full items-center justify-between rounded-2xl border border-[#DCE7FF] bg-[#EDF4FF] p-4 hover:bg-[#E4EEFF]">
        <div className="flex items-center gap-4">
          <FaRegArrowAltCircleUp className="ml-12 text-base text-[#436fff]" />

          <h3 className="font-semibold text-blue-700 sm:text-[6px] md:text-[12px] lg:text-[16px]">
            Upgrade to Growth Plan
          </h3>
        </div>
      </button>

      {/* Wallet */}
      <WalletBalance />

      {/* Coupon */}
      <div className="mt-4">
        <CouponSection />
      </div>

      {/* Pricing */}
      <div className="mt-6 space-y-3">
        <div className="flex justify-between">
          <p className="text-[#6b7280]">Subtotal</p>
          <p>₹14,999</p>
        </div>

        <div className="flex justify-between">
          <p className="text-[#6b7280]">Tax (18% GST)</p>
          <p>₹1079.64</p>
        </div>
      </div>

      <hr className="my-5" />

      {/* Total */}
      <div className="flex items-center justify-between">
        <h2 className="text-[18px] font-bold text-[#111827]">
          Total due today
        </h2>

        <h1 className="text-[24px] font-bold text-[#1977f2]">₹16,078.64</h1>
      </div>

      {/* Payment Button */}
      <button className="mt-6 w-full rounded-xl bg-[#1977f2] py-4 font-medium text-white hover:bg-blue-700">
        Proceed to Payment
      </button>
    </Card>
  );
}

export default OrderSummary;

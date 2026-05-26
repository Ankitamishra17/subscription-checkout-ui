import { Tag, ChevronDown } from "lucide-react";

function CouponSection() {
  return (
    <div className="rounded-lg border p-4">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Tag size={18} />

          <p className="font-semibold text-[#111827]">Apply Coupon</p>
        </div>

        <ChevronDown size={18} />
      </div>

      {/* Coupon Input */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          placeholder="Enter coupon code"
          className="w-full rounded border px-3 py-2 text-[#6b7280] outline-none"
        />

        <button className="rounded border px-4 py-2 text-[#1977f2]">
          Apply
        </button>
      </div>

      {/* Coupon Card 1 */}
      <div className="mt-4 flex items-center justify-between rounded-lg border-2 border-[#1977f2] p-3">
        <div>
          <p className="font-bold text-[#111827]">WELCOME20</p>

          <p className="text-xs text-[#6b7280]">20% off first month</p>
        </div>

        <input type="radio" checked readOnly className="accent-blue-600" />
      </div>

      {/* Coupon Card 2 */}
      <div className="mt-3 flex items-center justify-between rounded border p-3">
        <div>
          <p className="font-bold text-[#111827]">ANNUAL50</p>

          <p className="text-xs text-[#6b7280]">50% annual plans</p>
        </div>

        <input type="radio" />
      </div>
    </div>
  );
}

export default CouponSection;

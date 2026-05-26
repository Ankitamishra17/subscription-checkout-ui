import { Wallet } from "lucide-react";

function WalletBalance() {
  return (
    <div className="flex items-center justify-between rounded-lg border p-4">
      <div className="flex gap-2">
        <Wallet size={18} className="text-[#1977f2]" />

        <div>
          <p className="text-sm font-semibold text-[#111827]">Wallet Balance</p>

          <p className="text-xs text-[#6B7280]">₹500 available</p>
        </div>
      </div>

      <button className="rounded border px-3 py-1 text-[#1977f2]">Apply</button>
    </div>
  );
}

export default WalletBalance;

import { Search, Menu, User, Crown } from "lucide-react";

function Navbar() {
  return (
    <header className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-0 w-full border-b border-white bg-white px-4 py-3 md:px-8">
      {/* Search */}
      <div className="flex w-full md:w-[320px] items-center gap-2 rounded-md border border-[#1977f2] px-3 py-2">
        <input
          placeholder="Find influencers to collaborate with"
          className="w-full text-sm outline-none placeholder:text-[#6B7280]"
        />

        <Search size={16} />
      </div>

      {/* Right side */}
      <div className="flex w-full md:w-auto flex-wrap items-center justify-center gap-2 md:justify-end">
        {/* Upgrade */}
        <button className="flex items-center gap-2 rounded-md bg-[#F5B544] px-3 py-2 text-xs text-white md:px-4">
          <Crown size={14} />

          <span className="hidden sm:block">Upgrade</span>
        </button>

        {/* Create Campaign */}
        <button className="rounded-md bg-[#2563EB] px-3 py-2 text-xs text-white md:px-4">
          + Create Campaign
        </button>

        {/* User + Menu */}
        <div className="flex items-center rounded-full border border-white bg-white px-2 py-2 shadow-sm">
          <User size={18} className="text-gray-500" />

          <Menu size={18} className="ml-2 text-gray-500" />
        </div>
      </div>
    </header>
  );
}

export default Navbar;

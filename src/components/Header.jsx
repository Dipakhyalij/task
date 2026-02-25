import { Clock, Calendar } from "lucide-react";

function Header() {
  return (
    <div className="bg-white rounded-2xl px-6 py-4 flex justify-between items-center shadow-sm">

      {/* Title */}
      <h2 className="text-lg font-semibold text-gray-700">
        People
      </h2>

      {/* Right Controls */}
      <div className="flex items-center gap-4">

        {/* Timezone */}
        <div className="bg-[#F4F5F7] px-3 py-1.5 rounded-full text-sm text-gray-600">
          MST
        </div>

        {/* Timer */}
        <div className="flex items-center gap-2 bg-[#F4F5F7] px-3 py-1.5 rounded-full text-sm text-gray-600">
          <Clock size={14} />
          02:03:02
        </div>

        {/* Calendar */}
        <div className="p-2 bg-[#F4F5F7] rounded-lg cursor-pointer">
          <Calendar size={18} />
        </div>

        {/* Avatar */}
        <img
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt="profile"
          className="w-9 h-9 rounded-full object-cover"
        />
      </div>
    </div>
  );
}

export default Header;
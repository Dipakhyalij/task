function Sidebar() {
  return (
    <div className="hidden md:flex w-[260px] w-64 bg-[#2C2C2C] text-white p-6 flex flex-col justify-between">
      <div>
        <h1 className="text-2xl font-bold mb-10">CORE</h1>

        <nav className="space-y-4">
          <p className="text-gray-400">Home</p>
          <p className="text-gray-400">My Info</p>
          <p className="bg-white text-black px-3 py-2 rounded-lg">
            People
          </p>
          <p className="text-gray-400">Team Management</p>
          <p className="text-gray-400">Project Setup</p>
          <p className="text-gray-400">Hiring</p>
          <p className="text-gray-400">Report</p>
        </nav>
      </div>

      <div className="text-gray-400">Settings</div>
    </div>
  );
}

export default Sidebar;
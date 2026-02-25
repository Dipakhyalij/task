import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import EmployeeCard from "../components/EmployeeCard";
import Pagination from "../components/Pagination";

const employees = [
  {
    name: "Ethan Lee",
    role: "IT Specialist",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    name: "Emily Baker",
    role: "Marketing Manager",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    name: "Michael Shaun",
    role: "Sales Director",
    image: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    name: "Liam Carter",
    role: "Product Designer",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
  },
   {
    name: "Ethan Lee",
    role: "IT Specialist",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    name: "Emily Baker",
    role: "Marketing Manager",
    image: "https://randomuser.me/api/portraits/women/8.jpg",
  },
  {
    name: "Michael Shaun",
    role: "Sales Director",
    image: "https://randomuser.me/api/portraits/men/6.jpg",
  },
  {
    name: "Liam Carter",
    role: "Product Designer",
    image: "https://randomuser.me/api/portraits/men/7.jpg",
  },
];

function People() {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-6 overflow-auto">
        <Header />

        {/* Search + Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <input
            type="text"
            placeholder="Search employee name or number"
            className="w-full md:w-96 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <div className="flex gap-3">
            <button className="p-2 bg-white rounded-lg shadow">
              ⬇
            </button>
            <button className="p-2 bg-white rounded-lg shadow">
              🔍
            </button>
            <button className="p-2 bg-black text-white rounded-lg shadow">
              +
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {employees.map((emp, index) => (
            <EmployeeCard key={index} {...emp} />
          ))}
        </div>

        <Pagination />
      </div>
    </div>
  );
}

export default People;
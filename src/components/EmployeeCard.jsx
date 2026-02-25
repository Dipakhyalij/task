function EmployeeCard({ name, role, image }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 text-center hover:shadow-lg transition">
      <img
        src={image}
        alt={name}
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
      />

      <h3 className="font-semibold text-lg">{name}</h3>
      <p className="text-gray-500 text-sm mb-3">{role}</p>

      <div className="flex justify-center gap-2">
        <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
        <span className="w-2 h-2 bg-green-400 rounded-full"></span>
        <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
      </div>
    </div>
  );
}

export default EmployeeCard;
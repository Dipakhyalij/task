function Pagination() {
  return (
    <div className="mt-8 bg-white rounded-lg shadow p-4 flex flex-col md:flex-row justify-between items-center gap-3">
      <div className="flex items-center gap-3">
        <span>Rows per page:</span>
        <select className="border px-2 py-1 rounded">
          <option>100</option>
          <option>50</option>
          <option>25</option>
        </select>
      </div>

      <div>1–100 of 500</div>

      <div className="flex gap-2">
        <button className="px-3 py-1 border rounded">{"<"}</button>
        <button className="px-3 py-1 border rounded">{">"}</button>
      </div>
    </div>
  );
}

export default Pagination;
function StatCard({ title, value, change, icon }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h3 className="text-2xl font-bold text-slate-800 mt-2">
            {value}
          </h3>
        </div>

        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl">
          {icon}
        </div>

      </div>

      <p className="text-sm text-green-600 mt-4">
        {change}
      </p>

    </div>
  );
}

export default StatCard;
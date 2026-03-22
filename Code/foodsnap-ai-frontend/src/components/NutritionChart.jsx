import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const COLORS = ["#f97316", "#3b82f6", "#eab308", "#ec4899", "#22c55e"];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl shadow-md px-3 py-2 text-sm">
        <p className="font-semibold text-gray-700">{label}</p>
        <p className="text-emerald-600 font-bold">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

const NutritionChart = ({ nutrition }) => {
  if (!nutrition) return null;

  const data = [
    { name: "Calories", value: parseFloat(nutrition.Calories) || 0 },
    { name: "Protein", value: parseFloat(nutrition.Protein) || 0 },
    { name: "Carbs", value: parseFloat(nutrition.Carbohydrates) || 0 },
    { name: "Fat", value: parseFloat(nutrition.Fat) || 0 },
    { name: "Fiber", value: parseFloat(nutrition.Fiber) || 0 },
  ];

  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} barCategoryGap="30%">
        <XAxis
          dataKey="name"
          tick={{ fontSize: 11, fill: "#9ca3af" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "#9ca3af" }}
          axisLine={false}
          tickLine={false}
          width={30}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,0,0,0.04)" }} />
        <Bar dataKey="value" radius={[6, 6, 0, 0]}>
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default NutritionChart;
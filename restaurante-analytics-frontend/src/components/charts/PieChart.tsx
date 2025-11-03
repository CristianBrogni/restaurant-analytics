import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface PieChartProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
  nameKey: string;
  valueKey: string;
  title?: string;
  colors?: string[];
}

const DEFAULT_COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
  "#06b6d4",
  "#84cc16",
];

export function PieChart({
  data,
  nameKey,
  valueKey,
  title,
  colors = DEFAULT_COLORS,
}: PieChartProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat("pt-BR").format(value);
  };

  const isCurrency =
    title?.toLowerCase().includes("revenue") ||
    title?.toLowerCase().includes("receita") ||
    valueKey.toLowerCase().includes("revenue") ||
    valueKey.toLowerCase().includes("total");

  const customTooltip = ({
    active,
    payload,
  }: {
    active?: boolean;
    payload?: Array<{
      name: string;
      value: number;
      payload: { [key: string]: unknown };
    }>;
  }) => {
    if (active && payload && payload.length) {
      const entry = payload[0];
      const total = data.reduce(
        (sum, item) => sum + (Number(item[valueKey]) || 0),
        0
      );
      const percent = ((entry.value / total) * 100).toFixed(1);

      return (
        <div className="bg-white border border-gray-300 rounded-lg shadow-lg p-3">
          <p className="text-sm font-semibold">{entry.name}</p>
          <p
            className={`text-lg ${
              isCurrency ? "text-green-600" : "text-blue-600"
            }`}
          >
            {isCurrency
              ? formatCurrency(entry.value)
              : formatNumber(entry.value)}
          </p>
          <p className="text-xs text-gray-500 mt-1">{percent}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {title && (
        <h3 className="text-xl font-bold mb-4 text-gray-800">{title}</h3>
      )}
      <ResponsiveContainer width="100%" height={300}>
        <RechartsPieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={(props: { name?: string; percent?: number }) =>
              `${props.name ?? ""}: ${((props.percent ?? 0) * 100).toFixed(0)}%`
            }
            outerRadius={80}
            fill="#8884d8"
            dataKey={valueKey}
            nameKey={nameKey}
          >
            {data.map((_entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Pie>
          <Tooltip content={customTooltip} />
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  );
}

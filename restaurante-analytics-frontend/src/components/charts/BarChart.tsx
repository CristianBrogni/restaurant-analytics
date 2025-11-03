import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface BarChartProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
  xKey: string;
  yKey: string;
  title?: string;
  color?: string;
  hideLegend?: boolean;
  tooltipLabel?: string;
}

export function BarChart({
  data,
  xKey,
  yKey,
  title,
  color = "#10b981",
  hideLegend = false,
  tooltipLabel,
}: BarChartProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat("pt-BR").format(value);
  };

  const formatDate = (dateStr: string): string => {
    if (!dateStr) return dateStr;
    const isDateField =
      xKey.toLowerCase().includes("day") || xKey.toLowerCase().includes("date");
    if (!isDateField) {
      return dateStr;
    }
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) {
        const parts = dateStr.split("-");
        if (parts.length === 3) {
          const day = parts[2];
          const month = parts[1];
          const year = parts[0].slice(-2);
          return `${day}/${month}/${year}`;
        }
        return dateStr;
      }
      const day = date.getDate().toString().padStart(2, "0");
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const year = date.getFullYear().toString().slice(-2);
      return `${day}/${month}/${year}`;
    } catch {
      return dateStr;
    }
  };

  const isQuantity =
    yKey.toLowerCase().includes("qty") ||
    yKey.toLowerCase().includes("quantidade") ||
    title?.toLowerCase().includes("quantidade") ||
    title?.toLowerCase().includes("count");

  const isCurrency =
    !isQuantity &&
    (title?.toLowerCase().includes("receita") ||
      title?.toLowerCase().includes("revenue") ||
      yKey.toLowerCase().includes("revenue") ||
      (yKey.toLowerCase().includes("total") &&
        !yKey.toLowerCase().includes("qty")));

  const customTooltip = ({
    active,
    payload,
  }: {
    active?: boolean;
    payload?: Array<{ name: string; value: number; dataKey?: string }>;
  }) => {
    if (active && payload && payload.length) {
      const value = payload[0].value;
      let label = payload[0].name;
      if (tooltipLabel) {
        label = tooltipLabel;
      } else if (
        title?.toLowerCase().includes("receita") &&
        payload[0].dataKey?.toLowerCase().includes("revenue")
      ) {
        label = "Receita";
      } else if (
        title?.toLowerCase().includes("quantidade") &&
        (payload[0].dataKey?.toLowerCase().includes("qty") ||
          payload[0].dataKey?.toLowerCase().includes("quantidade"))
      ) {
        label = "Itens";
      } else if (payload[0].dataKey?.toLowerCase().includes("revenue")) {
        label = "Receita";
      } else if (payload[0].dataKey?.toLowerCase().includes("qty")) {
        label = "Itens";
      }

      if (title?.toLowerCase().includes("entregas por status")) {
        return (
          <div className="bg-white border border-gray-300 rounded-lg shadow-lg p-3">
            <p
              className={`text-lg ${
                isCurrency ? "text-green-600" : "text-blue-600"
              }`}
            >
              {isCurrency ? formatCurrency(value) : formatNumber(value)}
            </p>
          </div>
        );
      }

      return (
        <div className="bg-white border border-gray-300 rounded-lg shadow-lg p-3">
          <p className="text-sm font-semibold">{label}</p>
          <p
            className={`text-lg ${
              isCurrency ? "text-green-600" : "text-blue-600"
            }`}
          >
            {isCurrency ? formatCurrency(value) : formatNumber(value)}
          </p>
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
        <RechartsBarChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey={xKey}
            angle={-45}
            textAnchor="end"
            height={80}
            tick={{ fontSize: 12 }}
            tickFormatter={formatDate}
          />
          <YAxis
            tick={{ fontSize: 12 }}
            tickFormatter={(value) =>
              isCurrency ? formatCurrency(value) : formatNumber(value)
            }
          />
          <Tooltip content={customTooltip} />
          <Bar dataKey={yKey} fill={color} name={hideLegend ? "" : undefined} />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}

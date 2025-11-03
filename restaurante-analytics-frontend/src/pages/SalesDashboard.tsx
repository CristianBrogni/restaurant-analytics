import { useState, useEffect, useCallback, useMemo } from "react";
import { Filters } from "../components/Filters";
import { SalesFilters } from "../components/SalesFilters";
import { LineChart, BarChart, PieChart } from "../components/charts";
import { MetricCard } from "../components/MetricCard";
import { salesApi, paymentsApi, couponsApi } from "../services/api";
import type {
  BaseFilters,
  SalesFilters as SalesFiltersType,
  RevenueByDay,
  RevenueByChannel,
} from "../types/api";

interface PaymentByType {
  payment_type: string;
  total: number;
}

interface CouponUsage {
  coupon_code: string;
  usage_count: number;
}

const getDefaultDateRange = () => {
  const today = new Date();
  const todayISO = today.toISOString().split("T")[0];

  return {
    start_date: todayISO,
    end_date: todayISO,
  };
};

export function SalesDashboard() {
  const defaultDates = useMemo(() => getDefaultDateRange(), []);

  const [baseFilters, setBaseFilters] = useState<BaseFilters>(defaultDates);
  const [salesFilters, setSalesFilters] = useState<SalesFiltersType>({});

  const [revenueByDay, setRevenueByDay] = useState<RevenueByDay[]>([]);
  const [revenueByChannel, setRevenueByChannel] = useState<RevenueByChannel[]>(
    []
  );
  const [ticketAverage, setTicketAverage] = useState<number>(0);
  const [paymentByType, setPaymentByType] = useState<PaymentByType[]>([]);
  const [couponUsage, setCouponUsage] = useState<CouponUsage[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Apply default dates if no dates are selected
  const filtersWithDefaults = useMemo(() => {
    const filters = { ...baseFilters };
    if (!filters.start_date) {
      filters.start_date = defaultDates.start_date;
    }
    if (!filters.end_date) {
      filters.end_date = defaultDates.end_date;
    }
    return filters;
  }, [baseFilters, defaultDates]);

  const combinedFilters = useMemo(
    () => ({ ...filtersWithDefaults, ...salesFilters }),
    [filtersWithDefaults, salesFilters]
  );

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Sales data
      const [revenueDay, revenueChannel, ticket] = await Promise.all([
        salesApi.getRevenueByDay(combinedFilters),
        salesApi.getRevenueByChannel(combinedFilters),
        salesApi.getTicketAverage(combinedFilters),
      ]);

      setRevenueByDay(Array.isArray(revenueDay) ? revenueDay : []);
      setRevenueByChannel(Array.isArray(revenueChannel) ? revenueChannel : []);
      setTicketAverage(ticket.average_ticket || 0);

      const payments = await paymentsApi.getByType(combinedFilters);
      setPaymentByType(payments as unknown as PaymentByType[]);

      const coupons = await couponsApi.getUsage(filtersWithDefaults);
      setCouponUsage(coupons as unknown as CouponUsage[]);
    } catch (err: unknown) {
      const errorMessage =
        err &&
        typeof err === "object" &&
        "response" in err &&
        err.response &&
        typeof err.response === "object" &&
        "data" in err.response &&
        err.response.data &&
        typeof err.response.data === "object" &&
        "error" in err.response.data
          ? String(err.response.data.error)
          : "Erro ao carregar dados";
      setError(errorMessage);
      console.error("Erro ao carregar dados:", err);
    } finally {
      setLoading(false);
    }
  }, [combinedFilters, filtersWithDefaults]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  return (
    <main className="w-full px-6 sm:px-8 lg:px-12 xl:px-16 py-8">
      <div className="mb-8">
        <Filters
          filters={baseFilters}
          onChange={(newFilters) => {
            if (!newFilters.start_date || !newFilters.end_date) {
              setBaseFilters({ ...newFilters, ...defaultDates });
            } else {
              setBaseFilters(newFilters);
            }
          }}
        />
      </div>

      <div className="mb-12">
        <SalesFilters filters={salesFilters} onChange={setSalesFilters} />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Carregando dados...</p>
        </div>
      )}

      {!loading && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-8 mt-6">
            <MetricCard
              title="Ticket Médio"
              value={formatCurrency(ticketAverage)}
              color="blue"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {revenueByDay.length > 0 ? (
              <div>
                <LineChart
                  data={revenueByDay}
                  xKey="day"
                  yKey="revenue"
                  title="Faturamento Diário"
                  color="#3b82f6"
                />
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-6 flex items-center justify-center h-[400px]">
                <p className="text-gray-500">
                  Nenhum dado disponível para o período selecionado
                </p>
              </div>
            )}

            {revenueByChannel.length > 0 ? (
              <div>
                <PieChart
                  data={revenueByChannel}
                  nameKey="channel"
                  valueKey="revenue"
                  title="Faturamento por Canal"
                />
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-6 flex items-center justify-center h-[400px]">
                <p className="text-gray-500">
                  Nenhum dado disponível para os canais selecionados
                </p>
              </div>
            )}

            {paymentByType.length > 0 && (
              <div>
                <PieChart
                  data={paymentByType}
                  nameKey="payment_type"
                  valueKey="total"
                  title="Pagamentos por Tipo"
                />
              </div>
            )}

            {couponUsage.length > 0 && (
              <div>
                <BarChart
                  data={couponUsage}
                  xKey="coupon_code"
                  yKey="usage_count"
                  title="Uso de Cupons"
                  color="#ec4899"
                />
              </div>
            )}
          </div>
        </>
      )}
    </main>
  );
}

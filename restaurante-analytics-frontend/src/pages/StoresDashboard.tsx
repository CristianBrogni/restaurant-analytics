import { useState, useEffect, useCallback, useMemo } from "react";
import { Filters } from "../components/Filters";
import { StoreFilters } from "../components/StoreFilters";
import { BarChart, PieChart } from "../components/charts";
import { MetricCard } from "../components/MetricCard";
import { salesApi, customersApi } from "../services/api";
import type {
  BaseFilters,
  RevenueByChannel,
  CustomerStats,
} from "../types/api";

const getDefaultDateRange = () => {
  const today = new Date();
  const todayISO = today.toISOString().split("T")[0];

  return {
    start_date: todayISO,
    end_date: todayISO,
  };
};

interface RevenueByStore {
  store: string;
  revenue: number;
}

export function StoresDashboard() {
  const defaultDates = useMemo(() => getDefaultDateRange(), []);

  const [baseFilters, setBaseFilters] = useState<BaseFilters>(defaultDates);

  const [revenueByChannel, setRevenueByChannel] = useState<RevenueByChannel[]>(
    []
  );
  const [customerStats, setCustomerStats] = useState<CustomerStats>({});
  const [revenueByStore, setRevenueByStore] = useState<RevenueByStore[]>([]);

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

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [revenueChannel, stats, revenueStore] = await Promise.all([
        salesApi.getRevenueByChannel(filtersWithDefaults),
        customersApi.getStats(filtersWithDefaults),
        salesApi.getRevenueByStore(filtersWithDefaults),
      ]);

      setRevenueByChannel(Array.isArray(revenueChannel) ? revenueChannel : []);
      setCustomerStats(stats);
      setRevenueByStore(Array.isArray(revenueStore) ? revenueStore : []);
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
  }, [filtersWithDefaults]);

  useEffect(() => {
    loadData();
  }, [loadData]);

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
        <StoreFilters filters={baseFilters} onChange={setBaseFilters} />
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
          <div className="mb-8 mt-6">
            <MetricCard
              title="Total de Clientes"
              value={customerStats.total_customers || 0}
              color="green"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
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

            {revenueByStore.length > 0 && (
              <div>
                <BarChart
                  data={revenueByStore}
                  xKey="store"
                  yKey="revenue"
                  title="Faturamento por Loja"
                  color="#10b981"
                  tooltipLabel="Receita"
                />
              </div>
            )}
          </div>
        </>
      )}
    </main>
  );
}

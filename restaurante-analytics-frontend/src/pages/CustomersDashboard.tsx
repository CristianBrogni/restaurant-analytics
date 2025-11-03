import { useState, useEffect, useCallback, useMemo } from "react";
import { Filters } from "../components/Filters";
import { CustomerFilters } from "../components/CustomerFilters";
import { MetricCard } from "../components/MetricCard";
import { BarChart, PieChart } from "../components/charts";
import { customersApi } from "../services/api";
import type {
  BaseFilters,
  CustomerFilters as CustomerFiltersType,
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

interface Customer {
  id: number;
  customer_name: string;
  email: string;
  phone_number: string;
  gender: string;
  created_at: string;
}

export function CustomersDashboard() {
  const defaultDates = useMemo(() => getDefaultDateRange(), []);

  const [baseFilters, setBaseFilters] = useState<BaseFilters>(defaultDates);
  const [customerFilters, setCustomerFilters] = useState<CustomerFiltersType>(
    {}
  );

  const [customerStats, setCustomerStats] = useState<CustomerStats>({});
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [customersPagination, setCustomersPagination] = useState<{
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  } | null>(null);
  const [allCustomersForCharts, setAllCustomersForCharts] = useState<
    Customer[]
  >([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    () => ({ ...filtersWithDefaults, ...customerFilters }),
    [filtersWithDefaults, customerFilters]
  );

  const loadData = useCallback(
    async (page: number = 1) => {
      setLoading(true);
      setError(null);

      try {
        const [stats, customersResult, allCustomersResult] = await Promise.all([
          customersApi.getStats(combinedFilters),
          customersApi.list({
            ...combinedFilters,
            limit: 10,
            page: page,
          }),
          customersApi.list({
            ...combinedFilters,
            limit: 10000,
            page: 1,
          }),
        ]);

        setCustomerStats(stats);

        if (
          customersResult &&
          typeof customersResult === "object" &&
          "data" in customersResult &&
          "pagination" in customersResult
        ) {
          setCustomers(customersResult.data as unknown as Customer[]);
          setCustomersPagination(customersResult.pagination);
        } else {
          setCustomers(
            Array.isArray(customersResult)
              ? (customersResult as unknown as Customer[])
              : []
          );
          setCustomersPagination(null);
        }

        if (
          allCustomersResult &&
          typeof allCustomersResult === "object" &&
          "data" in allCustomersResult
        ) {
          setAllCustomersForCharts(
            allCustomersResult.data as unknown as Customer[]
          );
        } else if (Array.isArray(allCustomersResult)) {
          setAllCustomersForCharts(allCustomersResult as unknown as Customer[]);
        } else {
          setAllCustomersForCharts([]);
        }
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
    },
    [combinedFilters]
  );

  useEffect(() => {
    setCustomersPagination(null);
    loadData(1);
  }, [loadData]);

  const customersByGender = useMemo(() => {
    const genderCounts: Record<string, number> = {};
    allCustomersForCharts.forEach((customer) => {
      const gender = customer.gender || "Não informado";
      genderCounts[gender] = (genderCounts[gender] || 0) + 1;
    });
    return Object.entries(genderCounts).map(([gender, count]) => ({
      gender:
        gender === "M" ? "Masculino" : gender === "F" ? "Feminino" : gender,
      count,
    }));
  }, [allCustomersForCharts]);

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR");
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
        <CustomerFilters
          filters={customerFilters}
          onChange={setCustomerFilters}
        />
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
              title="Total de Clientes"
              value={customerStats.total_customers || 0}
              color="green"
            />
            <MetricCard
              title="Clientes Retornantes"
              value={customerStats.repeat_customers || 0}
              color="purple"
            />
          </div>

          {customersByGender.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div>
                <PieChart
                  data={customersByGender}
                  nameKey="gender"
                  valueKey="count"
                  title="Clientes por Gênero"
                />
              </div>
              <div>
                <BarChart
                  data={customersByGender}
                  xKey="gender"
                  yKey="count"
                  title="Distribuição por Gênero"
                  color="#10b981"
                />
              </div>
            </div>
          )}

          {/* Customers Table */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Lista de Clientes
              {customersPagination && (
                <span className="text-sm font-normal text-gray-500 ml-2">
                  ({customersPagination.total} total)
                </span>
              )}
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nome
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Telefone
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Gênero
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Data de Cadastro
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {customers.length > 0 ? (
                    customers.map((customer) => (
                      <tr key={customer.id}>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                          {customer.customer_name || `Cliente #${customer.id}`}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                          {customer.email || "-"}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                          {customer.phone_number || "-"}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                          {customer.gender === "M"
                            ? "Masculino"
                            : customer.gender === "F"
                            ? "Feminino"
                            : customer.gender || "-"}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                          {formatDate(customer.created_at)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-4 py-8 text-center text-sm text-gray-500"
                      >
                        Nenhum cliente encontrado com os filtros selecionados
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {customersPagination && customersPagination.totalPages > 1 && (
              <div className="mt-4 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Mostrando{" "}
                  {customersPagination.limit * (customersPagination.page - 1) +
                    1}{" "}
                  a{" "}
                  {Math.min(
                    customersPagination.limit * customersPagination.page,
                    customersPagination.total
                  )}{" "}
                  de {customersPagination.total} clientes
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={async () => {
                      if (customersPagination && customersPagination.page > 1) {
                        const newPage = customersPagination.page - 1;
                        const result = await customersApi.list({
                          ...combinedFilters,
                          limit: customersPagination.limit,
                          page: newPage,
                        });
                        if (
                          result &&
                          typeof result === "object" &&
                          "data" in result
                        ) {
                          setCustomers(result.data as unknown as Customer[]);
                          setCustomersPagination(result.pagination);
                        }
                      }
                    }}
                    disabled={
                      !customersPagination || customersPagination.page <= 1
                    }
                    className="px-7 py-3.5 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-center"
                  >
                    Anterior
                  </button>
                  <span className="px-4 py-3.5 text-sm text-gray-700 flex items-center">
                    {customersPagination &&
                      `Página ${customersPagination.page} de ${customersPagination.totalPages}`}
                  </span>
                  <button
                    onClick={async () => {
                      if (
                        customersPagination &&
                        customersPagination.page <
                          customersPagination.totalPages
                      ) {
                        const newPage = customersPagination.page + 1;
                        const result = await customersApi.list({
                          ...combinedFilters,
                          limit: customersPagination.limit,
                          page: newPage,
                        });
                        if (
                          result &&
                          typeof result === "object" &&
                          "data" in result
                        ) {
                          setCustomers(result.data as unknown as Customer[]);
                          setCustomersPagination(result.pagination);
                        }
                      }
                    }}
                    disabled={
                      !customersPagination ||
                      customersPagination.page >= customersPagination.totalPages
                    }
                    className="px-7 py-3.5 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-center"
                  >
                    Próxima
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </main>
  );
}

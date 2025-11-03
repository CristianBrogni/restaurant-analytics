import { useState, useEffect } from "react";
import type { BaseFilters } from "../types/api";
import { filterOptionsApi, type FilterOption } from "../services/api";

interface StoreFiltersProps {
  filters: BaseFilters;
  onChange: (filters: BaseFilters) => void;
}

export function StoreFilters({ filters, onChange }: StoreFiltersProps) {
  const [stores, setStores] = useState<FilterOption[]>([]);

  // Always fetch all stores without filtering by sub_brand_id
  useEffect(() => {
    filterOptionsApi
      .getStores(undefined, undefined)
      .then((data) => {
        setStores(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setStores([]);
      });
  }, []);

  const handleChange = (value: string | number | undefined) => {
    const newFilters: BaseFilters = { ...filters };
    newFilters.store_id = value ? Number(value) : undefined;
    // Always remove sub_brand_id to ensure all brands are shown
    delete newFilters.sub_brand_id;
    onChange(newFilters);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">
        Filtros de Loja
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Loja
          </label>
          <select
            value={filters.store_id || ""}
            onChange={(e) =>
              handleChange(e.target.value ? Number(e.target.value) : undefined)
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todas as lojas</option>
            {stores.length > 0 ? (
              stores.map((store) => (
                <option key={store.id} value={store.id}>
                  {store.name || String(store.id)}
                </option>
              ))
            ) : (
              <option disabled>Nenhuma loja encontrada</option>
            )}
          </select>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import type { SalesFilters as SalesFiltersType } from "../types/api";
import { filterOptionsApi, type FilterOption } from "../services/api";

interface SalesFiltersProps {
  filters: SalesFiltersType;
  onChange: (filters: SalesFiltersType) => void;
}

export function SalesFilters({ filters, onChange }: SalesFiltersProps) {
  const [channels, setChannels] = useState<FilterOption[]>([]);

  useEffect(() => {
    filterOptionsApi
      .getChannels()
      .then((data) => {
        setChannels(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setChannels([]);
      });
  }, []);

  const handleChange = (
    key: keyof SalesFiltersType,
    value: string | number | undefined
  ) => {
    onChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">
        Filtros de Vendas
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Canal de Vendas
          </label>
          <select
            value={filters.channel_id || ""}
            onChange={(e) =>
              handleChange(
                "channel_id",
                e.target.value ? Number(e.target.value) : undefined
              )
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os canais</option>
            {channels.length > 0 ? (
              channels.map((channel) => (
                <option key={channel.id} value={channel.id}>
                  {channel.name || channel.description || String(channel.id)}
                </option>
              ))
            ) : (
              <option disabled>Nenhum canal encontrado</option>
            )}
          </select>
        </div>
      </div>
    </div>
  );
}

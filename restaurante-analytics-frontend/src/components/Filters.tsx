import type { BaseFilters } from "../types/api";

interface FiltersProps {
  filters: BaseFilters;
  onChange: (filters: BaseFilters) => void;
}

export function Filters({ filters, onChange }: FiltersProps) {
  const handleChange = (key: keyof BaseFilters, value: string | undefined) => {
    onChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Filtros de Data</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Data Inicial
          </label>
          <input
            type="date"
            value={filters.start_date || ""}
            onChange={(e) =>
              handleChange("start_date", e.target.value || undefined)
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Data Final
          </label>
          <input
            type="date"
            value={filters.end_date || ""}
            onChange={(e) =>
              handleChange("end_date", e.target.value || undefined)
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          onClick={() => onChange({})}
          className="px-8 py-4 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors text-sm text-center"
        >
          Limpar Filtros
        </button>
      </div>
    </div>
  );
}

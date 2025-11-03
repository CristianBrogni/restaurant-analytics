import { useState, useEffect } from "react";
import type { CustomerFilters as CustomerFiltersType } from "../types/api";

interface CustomerFiltersProps {
  filters: CustomerFiltersType;
  onChange: (filters: CustomerFiltersType) => void;
}

export function CustomerFilters({ filters, onChange }: CustomerFiltersProps) {
  const [minAge, setMinAge] = useState<string>("");
  const [maxAge, setMaxAge] = useState<string>("");

  // Convert age to birth date (year only for simplicity)
  const calculateBirthDateFromAge = (age: number): string => {
    const currentYear = new Date().getFullYear();
    const birthYear = currentYear - age;
    return `${birthYear}-01-01`;
  };

  // Convert birth date to age (approximate)
  const calculateAgeFromBirthDate = (birthDate: string | undefined): string => {
    if (!birthDate) return "";
    const birthYear = new Date(birthDate).getFullYear();
    const currentYear = new Date().getFullYear();
    return String(currentYear - birthYear);
  };

  // Initialize age fields from birth date filters (only once on mount)
  useEffect(() => {
    if (filters.min_birth_date && !minAge) {
      setMinAge(calculateAgeFromBirthDate(filters.min_birth_date));
    }
    if (filters.max_birth_date && !maxAge) {
      setMaxAge(calculateAgeFromBirthDate(filters.max_birth_date));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGenderChange = (value: string | undefined) => {
    onChange({
      ...filters,
      gender: value,
    });
  };

  const handleAgeChange = (type: "min" | "max", value: string) => {
    if (type === "min") {
      setMinAge(value);
      if (value) {
        const age = parseInt(value);
        if (!isNaN(age)) {
          const birthDate = calculateBirthDateFromAge(age);
          onChange({
            ...filters,
            min_birth_date: birthDate,
          });
        }
      } else {
        const newFilters = { ...filters };
        delete newFilters.min_birth_date;
        onChange(newFilters);
      }
    } else {
      setMaxAge(value);
      if (value) {
        const age = parseInt(value);
        if (!isNaN(age)) {
          const birthDate = calculateBirthDateFromAge(age);
          onChange({
            ...filters,
            max_birth_date: birthDate,
          });
        }
      } else {
        const newFilters = { ...filters };
        delete newFilters.max_birth_date;
        onChange(newFilters);
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">
        Filtros de Clientes
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Gênero
          </label>
          <select
            value={filters.gender || ""}
            onChange={(e) => handleGenderChange(e.target.value || undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos</option>
            <option value="M">Masculino</option>
            <option value="F">Feminino</option>
            <option value="O">Outro</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Idade
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <input
                type="number"
                min="0"
                max="120"
                value={minAge}
                onChange={(e) => handleAgeChange("min", e.target.value)}
                placeholder="Mín"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <input
                type="number"
                min="0"
                max="120"
                value={maxAge}
                onChange={(e) => handleAgeChange("max", e.target.value)}
                placeholder="Máx"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

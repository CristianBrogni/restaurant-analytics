import { useState, useEffect } from "react";
import type { ProductFilters as ProductFiltersType } from "../types/api";
import { filterOptionsApi, type FilterOption } from "../services/api";

interface ProductFiltersProps {
  filters: ProductFiltersType;
  onChange: (filters: ProductFiltersType) => void;
  brandId?: number;
  subBrandId?: number;
}

export function ProductFilters({
  filters,
  onChange,
  brandId,
  subBrandId,
}: ProductFiltersProps) {
  const [categories, setCategories] = useState<FilterOption[]>([]);
  const [products, setProducts] = useState<FilterOption[]>([]);

  useEffect(() => {
    filterOptionsApi
      .getCategories(brandId, subBrandId)
      .then((data) => {
        setCategories(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setCategories([]);
      });
  }, [brandId, subBrandId]);

  useEffect(() => {
    filterOptionsApi
      .getProducts(brandId, subBrandId, filters.category_id, undefined)
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setProducts([]);
      });
  }, [brandId, subBrandId, filters.category_id]);

  const handleChange = (
    key: keyof ProductFiltersType,
    value: string | number | boolean | undefined
  ) => {
    onChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">
        Filtros de Produtos
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Categoria
          </label>
          <select
            value={filters.category_id || ""}
            onChange={(e) =>
              handleChange(
                "category_id",
                e.target.value ? Number(e.target.value) : undefined
              )
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todas as categorias</option>
            {categories.length > 0 ? (
              categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name || String(category.id)}
                </option>
              ))
            ) : (
              <option disabled>Nenhuma categoria encontrada</option>
            )}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Produto
          </label>
          <select
            value={filters.product_id || ""}
            onChange={(e) =>
              handleChange(
                "product_id",
                e.target.value ? Number(e.target.value) : undefined
              )
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os produtos</option>
            {products.length > 0 ? (
              products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name || String(product.id)}
                </option>
              ))
            ) : (
              <option disabled>Nenhum produto encontrado</option>
            )}
          </select>
        </div>
      </div>
    </div>
  );
}

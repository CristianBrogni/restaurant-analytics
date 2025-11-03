import axios from "axios";
import type {
  SalesFilters,
  RevenueByDay,
  RevenueByChannel,
  TicketAverage,
  TopProduct,
  CustomerFilters,
  CustomerStats,
  ProductFilters,
  PaymentFilters,
  DeliveryFilters,
  CouponFilters,
  PaymentSummary,
  DeliverySummary,
  CouponSummary,
  PaginatedResponse,
} from "../types/api";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

function buildQueryParams(filters: object): string {
  const params = new URLSearchParams();
  Object.entries(filters as Record<string, unknown>).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, String(value));
    }
  });
  return params.toString();
}

export const salesApi = {
  getRevenueByDay: async (
    filters: SalesFilters = {}
  ): Promise<RevenueByDay[]> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/sales/revenue-daily?${params}`);
    return response.data;
  },

  getRevenueByChannel: async (
    filters: SalesFilters = {}
  ): Promise<RevenueByChannel[]> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/sales/revenue-by-channel?${params}`);
    return response.data;
  },

  getTicketAverage: async (
    filters: SalesFilters = {}
  ): Promise<TicketAverage> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/sales/ticket-average?${params}`);
    return response.data;
  },

  getTopProducts: async (
    filters: SalesFilters & { limit?: number; page?: number } = {}
  ): Promise<TopProduct[] | PaginatedResponse<TopProduct>> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/sales/top-products?${params}`);
    if (response.data && response.data.pagination) {
      return response.data as PaginatedResponse<TopProduct>;
    }
    return Array.isArray(response.data) ? response.data : [];
  },

  getRevenueByStore: async (
    filters: SalesFilters = {}
  ): Promise<Array<{ store: string; revenue: number }>> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/sales/revenue-by-store?${params}`);
    return Array.isArray(response.data) ? response.data : [];
  },

  getRevenueBySubBrand: async (
    filters: SalesFilters = {}
  ): Promise<Array<{ sub_brand: string; revenue: number }>> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/sales/revenue-by-sub-brand?${params}`);
    return Array.isArray(response.data) ? response.data : [];
  },

  getRevenueByCategory: async (
    filters: SalesFilters = {}
  ): Promise<Array<{ category: string; revenue: number }>> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/sales/revenue-by-category?${params}`);
    return Array.isArray(response.data) ? response.data : [];
  },
};

// Customers API
export const customersApi = {
  getStats: async (filters: CustomerFilters = {}): Promise<CustomerStats> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/customers/stats?${params}`);
    return response.data;
  },

  list: async (
    filters: CustomerFilters & { limit?: number; page?: number } = {}
  ): Promise<
    Record<string, unknown>[] | PaginatedResponse<Record<string, unknown>>
  > => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/customers/list?${params}`);
    if (response.data && response.data.pagination) {
      return response.data as PaginatedResponse<Record<string, unknown>>;
    }
    return Array.isArray(response.data) ? response.data : [];
  },
};

// Products API
export const productsApi = {
  list: async (
    filters: ProductFilters = {}
  ): Promise<Record<string, unknown>[]> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/products/list?${params}`);
    return response.data;
  },

  top: async (
    filters: ProductFilters = {}
  ): Promise<Record<string, unknown>[]> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/products/top?${params}`);
    return response.data;
  },
};

export const paymentsApi = {
  getSummary: async (filters: PaymentFilters = {}): Promise<PaymentSummary> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/payments/summary?${params}`);
    return response.data;
  },

  getByType: async (
    filters: PaymentFilters = {}
  ): Promise<Record<string, unknown>[]> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/payments/by-type?${params}`);
    return response.data;
  },
};

export const deliveriesApi = {
  getSummary: async (
    filters: DeliveryFilters = {}
  ): Promise<DeliverySummary> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/deliveries/summary?${params}`);
    return response.data;
  },

  getByStatus: async (
    filters: DeliveryFilters = {}
  ): Promise<Record<string, unknown>[]> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/deliveries/by-status?${params}`);
    return response.data;
  },
};

export const couponsApi = {
  getSummary: async (filters: CouponFilters = {}): Promise<CouponSummary> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/coupons/summary?${params}`);
    return response.data;
  },

  getUsage: async (
    filters: CouponFilters = {}
  ): Promise<Record<string, unknown>[]> => {
    const params = buildQueryParams(filters);
    const response = await api.get(`/coupons/usage?${params}`);
    return response.data;
  },
};

export interface FilterOption {
  id?: number;
  name?: string;
  description?: string;
  [key: string]: unknown;
}

export const filterOptionsApi = {
  getBrands: async (): Promise<FilterOption[]> => {
    try {
      const response = await api.get("/filter-options/brands");
      return Array.isArray(response.data) ? response.data : [];
    } catch {
      return [];
    }
  },

  getSubBrands: async (brandId?: number): Promise<FilterOption[]> => {
    try {
      const params = brandId ? `?brand_id=${brandId}` : "";
      const response = await api.get(`/filter-options/sub-brands${params}`);
      return Array.isArray(response.data) ? response.data : [];
    } catch {
      return [];
    }
  },

  getStores: async (
    brandId?: number,
    subBrandId?: number
  ): Promise<FilterOption[]> => {
    try {
      const params = new URLSearchParams();
      if (brandId) params.append("brand_id", String(brandId));
      if (subBrandId) params.append("sub_brand_id", String(subBrandId));
      const queryString = params.toString();
      const response = await api.get(
        `/filter-options/stores${queryString ? `?${queryString}` : ""}`
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch {
      return [];
    }
  },

  getChannels: async (brandId?: number): Promise<FilterOption[]> => {
    try {
      const params = brandId ? `?brand_id=${brandId}` : "";
      const response = await api.get(`/filter-options/channels${params}`);
      return Array.isArray(response.data) ? response.data : [];
    } catch {
      return [];
    }
  },

  getPaymentTypes: async (brandId?: number): Promise<FilterOption[]> => {
    try {
      const params = brandId ? `?brand_id=${brandId}` : "";
      const response = await api.get(`/filter-options/payment-types${params}`);
      return Array.isArray(response.data) ? response.data : [];
    } catch {
      return [];
    }
  },

  getCustomers: async (
    brandId?: number,
    subBrandId?: number,
    storeId?: number
  ): Promise<FilterOption[]> => {
    try {
      const params = new URLSearchParams();
      if (brandId) params.append("brand_id", String(brandId));
      if (subBrandId) params.append("sub_brand_id", String(subBrandId));
      if (storeId) params.append("store_id", String(storeId));
      const queryString = params.toString();
      const response = await api.get(
        `/filter-options/customers${queryString ? `?${queryString}` : ""}`
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch {
      return [];
    }
  },

  getSalesStatuses: async (
    brandId?: number,
    subBrandId?: number,
    storeId?: number
  ): Promise<FilterOption[]> => {
    try {
      const params = new URLSearchParams();
      if (brandId) params.append("brand_id", String(brandId));
      if (subBrandId) params.append("sub_brand_id", String(subBrandId));
      if (storeId) params.append("store_id", String(storeId));
      const queryString = params.toString();
      const response = await api.get(
        `/filter-options/sales-statuses${queryString ? `?${queryString}` : ""}`
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch {
      return [];
    }
  },

  getSalesOrigins: async (
    brandId?: number,
    subBrandId?: number,
    storeId?: number
  ): Promise<FilterOption[]> => {
    try {
      const params = new URLSearchParams();
      if (brandId) params.append("brand_id", String(brandId));
      if (subBrandId) params.append("sub_brand_id", String(subBrandId));
      if (storeId) params.append("store_id", String(storeId));
      const queryString = params.toString();
      const response = await api.get(
        `/filter-options/sales-origins${queryString ? `?${queryString}` : ""}`
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch {
      return [];
    }
  },

  getCategories: async (
    brandId?: number,
    subBrandId?: number
  ): Promise<FilterOption[]> => {
    try {
      const params = new URLSearchParams();
      if (brandId) params.append("brand_id", String(brandId));
      if (subBrandId) params.append("sub_brand_id", String(subBrandId));
      const queryString = params.toString();
      const response = await api.get(
        `/filter-options/categories${queryString ? `?${queryString}` : ""}`
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch {
      return [];
    }
  },

  getProducts: async (
    brandId?: number,
    subBrandId?: number,
    categoryId?: number,
    nameSearch?: string
  ): Promise<FilterOption[]> => {
    try {
      const params = new URLSearchParams();
      if (brandId) params.append("brand_id", String(brandId));
      if (subBrandId) params.append("sub_brand_id", String(subBrandId));
      if (categoryId) params.append("category_id", String(categoryId));
      if (nameSearch) params.append("name_search", nameSearch);
      const queryString = params.toString();
      const response = await api.get(
        `/filter-options/products${queryString ? `?${queryString}` : ""}`
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch {
      return [];
    }
  },
};

export interface BaseFilters {
  start_date?: string;
  end_date?: string;
  brand_id?: number;
  sub_brand_id?: number;
  store_id?: number;
}

export interface SalesFilters extends BaseFilters {
  channel_id?: number;
  customer_id?: number;
  sale_status_desc?: string;
  origin?: string;
  min_total_amount?: number;
  max_total_amount?: number;
}

export interface CustomerFilters extends BaseFilters {
  gender?: string;
  min_birth_date?: string;
  max_birth_date?: string;
  has_multiple_purchases?: boolean;
  channel_id?: number;
}

export interface ProductFilters extends BaseFilters {
  category_id?: number;
  is_deleted?: boolean;
  product_id?: number;
  name_search?: string;
}

export interface PaymentFilters extends BaseFilters {
  payment_type_id?: number;
  is_online?: boolean;
  channel_id?: number;
}

export interface DeliveryFilters extends BaseFilters {
  courier_name?: string;
  status?: string;
}

export interface CouponFilters extends BaseFilters {
  is_active?: boolean;
  valid_from?: string;
  valid_until?: string;
}

// API Response Types
export interface RevenueByDay {
  day: string;
  revenue: number;
}

export interface RevenueByChannel {
  channel: string;
  revenue: number;
}

export interface TicketAverage {
  average_ticket: number;
}

export interface TopProduct {
  product: string;
  total_qty: number;
  revenue: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationMeta;
}

export interface CustomerStats {
  total_customers?: number;
  repeat_customers?: number;
  new_customers?: number;
  returning_customers?: number;
  [key: string]: unknown;
}

export interface DeliverySummary {
  [key: string]: unknown;
}

export interface PaymentSummary {
  [key: string]: unknown;
}

export interface CouponSummary {
  [key: string]: unknown;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

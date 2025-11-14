export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T | null;
}

export const successResponse = <T>(data: T, message = 'Operation successful'): ApiResponse<T> => ({
  success: true,
  message,
  data,
});

export const errorResponse = (message: string): ApiResponse => ({
  success: false,
  message,
  data: null,
});

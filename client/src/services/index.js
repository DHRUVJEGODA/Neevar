import api from "./api";

export const authService = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  logout: () => api.post("/auth/logout"),
  getMe: () => api.get("/auth/me"),
  forgotPassword: (email) => api.post("/auth/forgot-password", { email }),
  resetPassword: (token, password) => api.put(`/auth/reset-password/${token}`, { password }),
};

export const productService = {
  getAll: (params) => api.get("/products", { params }),
  getOne: (id) => api.get(`/products/${id}`),
  create: (data) => api.post("/products", data),
  update: (id, data) => api.put(`/products/${id}`, data),
  remove: (id) => api.delete(`/products/${id}`),
  addReview: (id, data) => api.post(`/products/${id}/reviews`, data),
};

export const categoryService = {
  getAll: () => api.get("/categories"),
  getOne: (id) => api.get(`/categories/${id}`),
  create: (data) => api.post("/categories", data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  remove: (id) => api.delete(`/categories/${id}`),
};

export const orderService = {
  create: (data) => api.post("/orders", data),
  getMyOrders: () => api.get("/orders/myorders"),
  getOne: (id) => api.get(`/orders/${id}`),
  markPaid: (id, paymentResult) => api.put(`/orders/${id}/pay`, paymentResult),
  // Admin
  getAll: (params) => api.get("/orders", { params }),
  updateStatus: (id, data) => api.put(`/orders/${id}/status`, data),
};

export const userService = {
  getProfile: () => api.get("/users/profile"),
  updateProfile: (data) => api.put("/users/profile", data),
  changePassword: (data) => api.put("/users/change-password", data),
  addAddress: (data) => api.post("/users/addresses", data),
  removeAddress: (id) => api.delete(`/users/addresses/${id}`),
  getWishlist: () => api.get("/users/wishlist"),
  toggleWishlist: (productId) => api.post(`/users/wishlist/${productId}`),
  // Admin
  getAllUsers: () => api.get("/users"),
  deleteUser: (id) => api.delete(`/users/${id}`),
};

export const couponService = {
  validate: (code, orderTotal) => api.post("/coupons/validate", { code, orderTotal }),
  // Admin
  getAll: () => api.get("/coupons"),
  create: (data) => api.post("/coupons", data),
  update: (id, data) => api.put(`/coupons/${id}`, data),
  remove: (id) => api.delete(`/coupons/${id}`),
};

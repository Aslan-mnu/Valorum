import { api } from './api';

export interface UserData {
  id: string;
  email: string;
  name: string;
  role: string;
  plan: string;
  avatar: string;
}

export interface PropertyData {
  id: string;
  title: string;
  category: string;
  status: string;
  city: string;
  country: string;
  price: number;
  beds: number;
  baths: number;
  area: number;
  rating: number;
  img: string;
  is_sold: boolean;
  created_at: string;
  user_email?: string;
}

export interface VehicleData {
  id: string;
  title: string;
  category: string;
  status: string;
  city: string;
  country: string;
  price: number;
  battery?: number;
  range_km?: number;
  power?: string;
  rating?: number;
  img: string;
  is_sold: boolean;
  created_at: string;
  user_email?: string;
}

export interface OrderData {
  id: string;
  product_id?: string;
  title: string;
  type: string;
  total_price: number;
  start_date?: string;
  end_date?: string;
  user_email: string;
  created_at: string;
}

export interface FavoriteData {
  id: string;
  product_id: string;
  type: 'property' | 'vehicle';
  created_at: string;
}

export interface PartnerRequestData {
  id: string;
  company: string;
  position: string;
  phone: string;
  message: string;
  status: string;
  admin_notes?: string;
  user_email: string;
}

export interface JobApplicationData {
  id: string;
  role_title: string;
  full_name: string;
  email: string;
  phone: string;
  portfolio?: string;
  message: string;
  status: string;
}

export interface AdminStats {
  total_users: number;
  total_properties: number;
  total_vehicles: number;
  total_orders: number;
  total_revenue: number;
  pending_partner_requests: number;
  pending_applications: number;
}

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// ─── AUTH ───────────────────────────────────────────

export async function registerUser(data: any): Promise<any> {
  try {
    const res = await api.post<any>('/auth/register/', {
      username: data.name?.replace(/\s+/g, '_').toLowerCase() || data.email,
      email: data.email.toLowerCase().trim(),
      password: data.password,
    }, { auth: false });
    return {
      success: true,
      user: {
        id: res.id,
        email: res.email,
        name: data.name || res.username || res.email?.split('@')[0],
        role: res.role || 'user',
        plan: res.plan || 'BASIC',
        avatar: res.avatar || '',
      }
    };
  } catch (error: any) {
    return { error: error.message || 'Qeydiyyat zamanı xəta baş verdi.' };
  }
}

export async function loginUser(data: any): Promise<any> {
  try {
    const email = data.email.toLowerCase().trim();
    const tokens = await api.post<any>('/auth/login/', {
      email,
      password: data.password,
    }, { auth: false });

    if (typeof window !== 'undefined') {
      localStorage.setItem('accessToken', tokens.access);
      localStorage.setItem('refreshToken', tokens.refresh);
    }

    const profile = await api.get<any>('/auth/profile/');

    return {
      success: true,
      user: {
        id: profile.id,
        email: profile.email,
        name: profile.username || profile.email?.split('@')[0],
        role: profile.role || 'user',
        plan: profile.plan || 'BASIC',
        avatar: profile.avatar || '',
      }
    };
  } catch (error: any) {
    return { error: 'E-poçt və ya şifrə yanlışdır.' };
  }
}

export async function checkSocialUser(email: string): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<any>>('/auth/users/', { params: { search: email }, auth: false });
    const user = (res.results || []).find((u: any) => u.email === email);
    if (user) {
      return {
        exists: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.username || user.email?.split('@')[0],
          role: user.role || 'user',
          plan: user.plan || 'BASIC',
          avatar: user.avatar || '',
        }
      };
    }
    return { exists: false };
  } catch {
    return { exists: false };
  }
}

export async function socialLogin(userData: { email: string; name: string; avatar?: string }): Promise<any> {
  try {
    const res = await api.post<any>('/auth/google/', {
      email: userData.email.toLowerCase().trim(),
      username: userData.name?.replace(/\s+/g, '_').toLowerCase(),
    }, { auth: false });

    if (typeof window !== 'undefined') {
      localStorage.setItem('accessToken', res.access);
      localStorage.setItem('refreshToken', res.refresh);
    }

    const user = res.user || res;
    return {
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.username || userData.name,
        role: user.role || 'user',
        plan: user.plan || 'BASIC',
        avatar: userData.avatar || user.avatar || '',
      }
    };
  } catch (error: any) {
    return { error: 'Giriş zamanı xəta baş verdi.' };
  }
}

export async function forgotPassword(email: string) {
  try {
    const res = await api.post<any>('/auth/forgot-password/', { email }, { auth: false });
    return { success: true, message: res.message || 'Kod göndərildi.' };
  } catch (error: any) {
    return { error: error.message || 'Xəta baş verdi.' };
  }
}

export async function verifyResetCode(email: string, code: string) {
  try {
    const res = await api.post<any>('/auth/verify-reset-code/', { email, code }, { auth: false });
    return { success: true, message: res.message };
  } catch (error: any) {
    return { error: error.message || 'Kod yanlışdır.' };
  }
}

export async function resetPassword(email: string, code: string, newPassword: string) {
  try {
    const res = await api.post<any>('/auth/reset-password/', { email, code, new_password: newPassword }, { auth: false });
    return { success: true, message: res.message || 'Şifrə yeniləndi.' };
  } catch (error: any) {
    return { error: error.message || 'Xəta baş verdi.' };
  }
}

// ─── PROPERTIES ─────────────────────────────────────

export async function getProperties(): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<PropertyData> | PropertyData[]>('/properties/', { params: { is_sold: 'false' }, auth: false });
    return Array.isArray(res) ? res : (res as PaginatedResponse<PropertyData>).results || [];
  } catch {
    return [];
  }
}

export async function getPropertyById(id: string): Promise<any> {
  try {
    return await api.get<PropertyData>(`/properties/${id}/`, { auth: false });
  } catch {
    return null;
  }
}

export async function getUserProperties(email: string): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<PropertyData> | PropertyData[]>('/properties/', { params: { search: email }, auth: false });
    return Array.isArray(res) ? res : (res as PaginatedResponse<PropertyData>).results || [];
  } catch {
    return [];
  }
}

export async function createProperty(data: any, userEmail: string): Promise<any> {
  try {
    const created = await api.post<PropertyData>('/properties/', data);
    return { success: true, property: created };
  } catch (error: any) {
    return { error: error.message || 'Xəta baş verdi.' };
  }
}

// ─── VEHICLES ───────────────────────────────────────

export async function getVehicles(): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<VehicleData> | VehicleData[]>('/vehicles/', { params: { is_sold: 'false' }, auth: false });
    return Array.isArray(res) ? res : (res as PaginatedResponse<VehicleData>).results || [];
  } catch {
    return [];
  }
}

export async function getVehicleById(id: string): Promise<any> {
  try {
    return await api.get<VehicleData>(`/vehicles/${id}/`, { auth: false });
  } catch {
    return null;
  }
}

export async function getUserVehicles(email: string): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<VehicleData> | VehicleData[]>('/vehicles/', { params: { search: email }, auth: false });
    return Array.isArray(res) ? res : (res as PaginatedResponse<VehicleData>).results || [];
  } catch {
    return [];
  }
}

export async function createVehicle(data: any, userEmail: string): Promise<any> {
  try {
    const created = await api.post<VehicleData>('/vehicles/', data);
    return { success: true, vehicle: created };
  } catch (error: any) {
    return { error: error.message || 'Xəta baş verdi.' };
  }
}

// ─── ORDERS ─────────────────────────────────────────

export async function createOrder(data: any, userEmail: string): Promise<any> {
  try {
    const body = {
      product_id: data.productId,
      title: data.title,
      type: data.type,
      total_price: data.totalPrice,
      start_date: data.startDate,
      end_date: data.endDate,
    };
    console.log('createOrder body:', JSON.stringify(body));
    const created = await api.post<OrderData>('/orders/', body);
    return { success: true, order: created };
  } catch (error: any) {
    console.error('createOrder error:', error.message);
    return { error: error.message || 'Sifariş yaradılmadı.' };
  }
}

export async function getReservedDates(productId: string): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<OrderData> | OrderData[]>('/orders/', { params: { search: productId }, auth: false });
    const orders = Array.isArray(res) ? res : (res as PaginatedResponse<OrderData>).results || [];
    const filtered = orders.filter((o: OrderData) => o.product_id === productId);
    return {
      success: true,
      reservedDates: filtered.map((o: OrderData) => ({
        startDate: o.start_date,
        endDate: o.end_date,
      })),
    };
  } catch {
    return { success: true, reservedDates: [] };
  }
}

export async function getProfile(): Promise<any> {
  try {
    const res = await api.get<any>('/auth/profile/');
    return { success: true, user: res };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function getOrdersByUserEmail(email: string): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<OrderData> | OrderData[]>('/orders/', { auth: false });
    return Array.isArray(res) ? res : (res as PaginatedResponse<OrderData>).results || [];
  } catch {
    return [];
  }
}

// ─── FAVORITES ──────────────────────────────────────

export async function toggleFavorite(userEmail: string, productId: string, type: "property" | "vehicle"): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<FavoriteData> | FavoriteData[]>('/favorites/');
    const items = Array.isArray(res) ? res : (res as PaginatedResponse<FavoriteData>).results || [];
    const fav = items.find((f: FavoriteData) => f.product_id === productId);

    if (fav) {
      await api.delete(`/favorites/${fav.id}/`);
      return { success: true, favorited: false };
    }

    await api.post<FavoriteData>('/favorites/', { product_id: productId, type });
    return { success: true, favorited: true };
  } catch {
    return { error: 'Xəta baş verdi.' };
  }
}

export async function getUserFavorites(userEmail: string): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<FavoriteData> | FavoriteData[]>('/favorites/');
    const favorites = Array.isArray(res) ? res : (res as PaginatedResponse<FavoriteData>).results || [];

    const propFavs = favorites.filter(f => f.type === 'property');
    const vehFavs = favorites.filter(f => f.type === 'vehicle');

    const properties = (await Promise.all(
      propFavs.map(f => getPropertyById(f.product_id))
    )).filter(Boolean);

    const vehicles = (await Promise.all(
      vehFavs.map(f => getVehicleById(f.product_id))
    )).filter(Boolean);

    return {
      success: true,
      properties,
      vehicles,
      favoriteIds: favorites.map(f => f.product_id),
    };
  } catch {
    return { success: false, properties: [], vehicles: [], favoriteIds: [] };
  }
}

// ─── ADMIN ──────────────────────────────────────────

export async function getAdminStats(): Promise<any> {
  try {
    const raw = await api.get<any>('/dashboard/stats/');
    return {
      success: true,
      stats: {
        totalUsers: raw.total_users || 0,
        totalRevenue: raw.total_revenue || 0,
        totalProps: raw.total_properties || 0,
        totalTrans: raw.total_vehicles || 0,
        totalOrders: raw.total_orders || 0,
        pendingPartnerRequests: raw.pending_partner_requests || 0,
        pendingApplications: raw.pending_applications || 0,
        recentOrders: raw.recent_orders || [],
        recentProperties: raw.recent_properties || [],
        recentVehicles: raw.recent_vehicles || [],
      }
    };
  } catch {
    return {
      success: true,
      stats: {
        totalUsers: 0, totalRevenue: 0, totalProps: 0, totalTrans: 0,
        totalOrders: 0, pendingPartnerRequests: 0, pendingApplications: 0,
        recentOrders: [], recentProperties: [], recentVehicles: [],
      }
    };
  }
}

export async function getAllUsers(): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<any> | any[]>('/auth/users/', { params: { page_size: '200' } });
    const items = Array.isArray(res) ? res : (res as PaginatedResponse<any>).results || [];
    return { success: true, users: items };
  } catch {
    return { success: false, users: [], error: 'İstifadəçilər yüklənə bilmədi' };
  }
}

export async function updateProperty(id: number | string, data: any): Promise<any> {
  try {
    await api.patch(`/properties/${id}/`, data);
    return { success: true };
  } catch (error: any) {
    return { error: error.message || 'Xəta baş verdi.' };
  }
}

export async function deleteProperty(id: number | string): Promise<any> {
  try {
    await api.delete(`/properties/${id}/`);
    return { success: true };
  } catch (error: any) {
    return { error: error.message || 'Xəta baş verdi.' };
  }
}

export async function updateVehicle(id: number | string, data: any): Promise<any> {
  try {
    await api.patch(`/vehicles/${id}/`, data);
    return { success: true };
  } catch (error: any) {
    return { error: error.message || 'Xəta baş verdi.' };
  }
}

export async function deleteVehicle(id: number | string): Promise<any> {
  try {
    await api.delete(`/vehicles/${id}/`);
    return { success: true };
  } catch (error: any) {
    return { error: error.message || 'Xəta baş verdi.' };
  }
}

export async function getAllPropertiesAdmin(): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<PropertyData> | PropertyData[]>('/properties/', { params: { page_size: '200' } });
    const items = Array.isArray(res) ? res : (res as PaginatedResponse<PropertyData>).results || [];
    return { success: true, properties: items };
  } catch {
    return { success: false, properties: [], error: 'Əmlaklar yüklənə bilmədi' };
  }
}

export async function getAllVehiclesAdmin(): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<VehicleData> | VehicleData[]>('/vehicles/', { params: { page_size: '200' } });
    const items = Array.isArray(res) ? res : (res as PaginatedResponse<VehicleData>).results || [];
    return { success: true, vehicles: items };
  } catch {
    return { success: false, vehicles: [], error: 'Nəqliyyat yüklənə bilmədi' };
  }
}

export async function getAllOrdersAdmin(): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<OrderData> | OrderData[]>('/orders/', { params: { page_size: '200' } });
    const items = Array.isArray(res) ? res : (res as PaginatedResponse<OrderData>).results || [];
    return { success: true, orders: items };
  } catch {
    return { success: false, orders: [], error: 'Sifarişlər yüklənə bilmədi' };
  }
}

export async function updateUserRole(userId: string, newRole: string): Promise<any> {
  try {
    await api.patch(`/auth/users/${userId}/`, { role: newRole });
    return { success: true };
  } catch {
    return { error: 'Xəta baş verdi.' };
  }
}

export async function upgradeUserPlan(userEmail: string, newPlan: string): Promise<any> {
  try {
    const profile = await api.get<any>('/auth/profile/');
    await api.patch(`/auth/users/${profile.id}/`, { plan: newPlan });
    if (typeof window !== 'undefined') {
      localStorage.setItem('userPlan', newPlan);
      window.dispatchEvent(new Event('planChanged'));
    }
    return { success: true };
  } catch {
    return { error: 'Xəta baş verdi.' };
  }
}

export async function getUserPlan(userEmail: string): Promise<any> {
  try {
    const profile = await api.get<any>('/auth/profile/');
    return { plan: profile.plan || 'BASIC' };
  } catch {
    return { plan: 'BASIC' };
  }
}

// ─── PARTNERSHIPS ───────────────────────────────────

export async function submitEliteContact(data: any, userEmail: string): Promise<any> {
  try {
    await api.post<PartnerRequestData>('/partner-requests/', {
      company: data.company,
      position: data.position,
      phone: data.phone,
      message: data.message,
    });
    return { success: true };
  } catch (error: any) {
    return { error: error.message || 'Xəta baş verdi.' };
  }
}

export async function getEliteRequests(): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<PartnerRequestData> | PartnerRequestData[]>('/partner-requests/', { params: { page_size: '200' } });
    const items = Array.isArray(res) ? res : (res as PaginatedResponse<PartnerRequestData>).results || [];
    return { success: true, requests: items };
  } catch {
    return { success: false, requests: [], error: 'Müraciətlər yüklənə bilmədi' };
  }
}

export async function updateEliteRequestStatus(requestId: string, action: "APPROVED" | "REJECTED", adminNotes?: string): Promise<any> {
  try {
    await api.patch(`/partner-requests/${requestId}/`, {
      status: action,
      admin_notes: adminNotes || '',
    });
    return { success: true };
  } catch {
    return { error: 'Xəta baş verdi.' };
  }
}

// ─── SELLER ─────────────────────────────────────────

export async function requestSellerStatus(email: string): Promise<any> {
  try {
    const profile = await api.get<any>('/auth/profile/');
    await api.patch(`/auth/users/${profile.id}/`, { seller_request_status: 'PENDING' });
    return { success: true };
  } catch {
    return { error: 'Xəta baş verdi.' };
  }
}

export async function updateSellerRequest(userId: string, action: "APPROVED" | "REJECTED"): Promise<any> {
  try {
    await api.patch(`/auth/users/${userId}/`, {
      role: action === 'APPROVED' ? 'seller' : 'user',
      seller_request_status: action === 'APPROVED' ? 'APPROVED' : 'REJECTED',
    });
    return { success: true };
  } catch {
    return { error: 'Xəta baş verdi.' };
  }
}

// ─── JOB APPLICATIONS ──────────────────────────────

export async function submitJobApplication(data: any): Promise<any> {
  try {
    await api.post<JobApplicationData>('/applications/', {
      role_title: data.roleTitle,
      full_name: data.fullName,
      email: data.email,
      phone: data.phone,
      portfolio: data.portfolio || '',
      message: data.message,
    }, { auth: false });
    return { success: true };
  } catch (error: any) {
    return { error: error.message || 'Xəta baş verdi.' };
  }
}

export async function getJobApplications(): Promise<any> {
  try {
    const res = await api.get<PaginatedResponse<JobApplicationData> | JobApplicationData[]>('/applications/', { params: { page_size: '200' } });
    const items = Array.isArray(res) ? res : (res as PaginatedResponse<JobApplicationData>).results || [];
    return { success: true, applications: items };
  } catch {
    return { success: false, applications: [], error: 'Müraciətlər yüklənə bilmədi' };
  }
}

export async function updateJobApplicationStatus(id: string, action: "ACCEPTED" | "REJECTED"): Promise<any> {
  try {
    await api.patch(`/applications/${id}/`, { status: action });
    return { success: true };
  } catch {
    return { error: 'Xəta baş verdi.' };
  }
}

import axios from "axios";

const API_URL = "http://localhost:3000";

export interface OrderItem {
  foodId: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

export interface Order {
  id?: number;
  orderNumber: string;
  date: string;
  restaurant: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status:
    | "Placed"
    | "Preparing"
    | "Out for Delivery"
    | "Delivered"
    | "Cancelled";

  customer: {
    name: string;
    mobile: string;
    email: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };

  paymentMethod: string;
}

export const getOrders = async (): Promise<Order[]> => {
  const response = await axios.get<Order[]>(
    `${API_URL}/orders`,
  );

  return response.data;
};

export const createOrder = async (
  order: Order,
): Promise<Order> => {
  const response = await axios.post<Order>(
    `${API_URL}/orders`,
    order,
  );

  return response.data;
};
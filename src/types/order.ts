export interface OrderItem {
  foodId: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

export interface Order {
  id?: number | string;
  orderNumber: string;
  date: string;
  restaurant: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  couponCode?: string;
  discount?: number;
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
  deliveryPartner?: {
    name: string;
    phone: string;
    rating: number;
    vehicleType: string;
    vehicleNumber: string;
    image?: string;
  };
  estimatedDelivery?: string;
  deliveryDistance?: string;
  tracking?: {
    restaurant: { lat: number; lng: number };
    deliveryPartner: { lat: number; lng: number };
    customer: { lat: number; lng: number };
  };
}
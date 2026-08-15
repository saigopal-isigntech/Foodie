import { Routes, Route } from "react-router-dom";

import MainLayout from "@/layouts/MainLayout";

import Home from "@/pages/Home/Home";
import Restaurants from "@/pages/Restaurants/Restaurants";
import RestaurantDetails from "@/pages/RestaurantDetails/RestaurantDetails";
import FoodDetails from "@/pages/FoodDetails/FoodDetails";
import Cart from "@/pages/Cart/Cart";
import Checkout from "@/pages/Checkout/Checkout";
import Orders from "@/pages/Orders/Orders";
import OrderDetails from "@/pages/OrderDetails/OrderDetails";
import Profile from "@/pages/Profile/Profile";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Restaurants */}
        <Route
          path="/restaurants"
          element={<Restaurants />}
        />

        {/* Restaurant Details */}
        <Route
          path="/restaurants/:restaurantId"
          element={<RestaurantDetails />}
        />

        {/* Food Details */}
        <Route
          path="/food/:foodId"
          element={<FoodDetails />}
        />

        {/* Cart */}
        <Route
          path="/cart"
          element={<Cart />}
        />

        {/* Checkout */}
        <Route
          path="/checkout"
          element={<Checkout />}
        />
        {/* Orders */}
        <Route
          path="/orders"
          element={<Orders />}
        />
        {/* Order Details */}
        <Route
          path="/orders/:orderId"
          element={<OrderDetails />}
        />
        {/* Profile */}
        <Route
          path="/profile"
          element={<Profile />}
        />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";

import Dashboard from "./pages/creator/Dashboard";
import CreateOrder from "./pages/creator/CreateOrder";
import MyOrders from "./pages/creator/MyOrders";
import OrderDetails from "./pages/creator/OrderDetails";
import EditOrder from "./pages/creator/EditOrder";
import Register from "./pages/Register";
import PurchaserDashboard from "./pages/purchaser/Dashboard";
import SubmittedOrders from "./pages/purchaser/SubmittedOrders";
import PurchaserOrderDetails from "./pages/purchaser/OrderDetails";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

    return (

        <Routes>

            {/* Public Route */}

            <Route
                path="/"
                element={<Login />}
            />

            {/* Creator Routes */}

            <Route
                path="/creator/dashboard"
                element={
                    <ProtectedRoute role="ROLE_CREATOR">
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/creator/create-order"
                element={
                    <ProtectedRoute role="ROLE_CREATOR">
                        <CreateOrder />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/creator/orders"
                element={
                    <ProtectedRoute role="ROLE_CREATOR">
                        <MyOrders />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/creator/orders/:id"
                element={
                    <ProtectedRoute role="ROLE_CREATOR">
                        <OrderDetails />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/creator/edit/:id"
                element={
                    <ProtectedRoute role="ROLE_CREATOR">
                        <EditOrder />
                    </ProtectedRoute>
                }
            />

            {/* Purchaser Routes */}

            <Route
                path="/purchaser/dashboard"
                element={
                    <ProtectedRoute role="ROLE_PURCHASER">
                        <PurchaserDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/purchaser/orders"
                element={
                    <ProtectedRoute role="ROLE_PURCHASER">
                        <SubmittedOrders />
                    </ProtectedRoute>
                }
            />
            <Route
                 path="/purchaser/orders/:id"
                  element={
                  <ProtectedRoute role="ROLE_PURCHASER">
                 <PurchaserOrderDetails />
             </ProtectedRoute>
              }
            />
            <Route
                path="/register"
                element={<Register />}
            />

        </Routes>

    );

}

export default App;
import api from "../api/axiosConfig";

const getMyOrders = () => {
    return api.get("/creator/orders");
};

const getOrder = (id) => {
    return api.get(`/creator/orders/${id}`);
};

const createOrder = (data) => {
    return api.post("/creator/orders", data);
};

const updateOrder = (id, data) => {
    return api.put(`/creator/orders/${id}`, data);
};

const submitOrder = (id) => {
    return api.post(`/creator/orders/${id}/submit`);
};

//Uncomment this only after you create the backend API
const getItems = () => {
    return api.get("/items");
};

const getDashboard = () => {
    return api.get("/creator/orders/dashboard");
};

export default {
    getMyOrders,
    getOrder,
    createOrder,
    updateOrder,
    submitOrder,
    getItems,
    getDashboard
};
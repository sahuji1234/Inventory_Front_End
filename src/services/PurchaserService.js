import api from "../api/axiosConfig";

const getSubmittedOrders = () => {
    return api.get("/purchaser/orders");
};

const getOrder = (id) => {
    return api.get(`/purchaser/orders/${id}`);
};

const approveOrder = (id) => {
    return api.put(`/purchaser/orders/${id}/approve`);
};

const rejectOrder = (id, data) => {
    return api.put(`/purchaser/orders/${id}/reject`, data);
};

const completeOrder = (id, data) => {
    return api.put(`/purchaser/orders/${id}/complete`, data);
};
const getDashboard = () => {
    return api.get("/purchaser/orders/dashboard");
};

export default {
    getSubmittedOrders,
    getOrder,
    approveOrder,
    rejectOrder,
    completeOrder,
    getDashboard
};
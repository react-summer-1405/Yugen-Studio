import apiClient from "../../api/apiClient";

export const getMyTickets = (params) =>
  apiClient.get("/ticket/AllTicketsMineUser", { params });

export const createTicket = (data) =>
  apiClient.post("/ticket/createTicket", data);

export const getTicketMessages = (ticketId) =>
  apiClient.get(`/ticket/message/chatDetailUser/${ticketId}`);

export const sendTicketMessage = (data) =>
  apiClient.post("/ticket/message/sendUser", data);

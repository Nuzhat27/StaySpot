import api from "./axios";

export const checkApiHealth = () =>
  api.get("/health").then((response) => response.data);
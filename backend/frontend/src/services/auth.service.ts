import api from "../api/axios";

interface LoginPayload {
  email: string;
  password: string;
}

async function loginUser(payload: LoginPayload) {
  const response = await api.post("/auth/login", payload);
  return response.data;
}

async function getProfile() {
  const response = await api.get("users/profile");
  return response.data;
}

export { loginUser, getProfile };

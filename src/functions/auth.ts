import { createServerFn } from "@tanstack/react-start";
import {
  getCurrentAdmin,
  handleAdminLogin,
  handleAdminLogout,
  handleChangeAdminPassword,
} from "./cms.server";

export interface AdminUser {
  id: number;
  email: string;
  name: string;
  role: string;
}

export const getAdminSessionServerFn = createServerFn({ method: "GET" }).handler(async () => {
  return await getCurrentAdmin();
});

export const loginServerFn = createServerFn({ method: "POST" })
  .validator((data: { email: string; password: string }) => data)
  .handler(async ({ data }) => {
    return await handleAdminLogin(data);
  });

export const logoutServerFn = createServerFn({ method: "POST" }).handler(async () => {
  return await handleAdminLogout();
});

export const changeAdminPasswordServerFn = createServerFn({ method: "POST" })
  .validator((data: { currentPassword: string; newPassword: string; newName?: string }) => data)
  .handler(async ({ data }) => {
    return await handleChangeAdminPassword(data);
  });

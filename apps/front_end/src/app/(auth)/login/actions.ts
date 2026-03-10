"use server";

import { redirect } from "next/navigation";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const loginAction = async (formData: FormData) => {
  try {
    const response = await axios.get(
      `${API_URL}/admin?agencyCode=${formData.get("agencyCode")}&password=${formData.get("password")}`,
    );
    const agencyHead: AgencyHead = res.data[0];

    if (!agencyHead) {
      throw new Error("Invalid agency code or password");
    }

    // set agency head cookies
    redirect("/dashboard/admin");
  } catch (error) {
    throw new Error("Login failed");
  }
};

export const logout = async () => {
  redirect("/login");
};

import { defineStore } from "pinia";
import { ref } from "vue";
import { login, register, checkEmail, getCurrentUser } from "@/api/auth"; // Service API

export const useAuthStore = defineStore("auth", () => {
  const token = ref(typeof window !== "undefined" ? localStorage.getItem("token") || "" : "");
  const user = ref<string | null>(null);
  const ObjUser = ref<null | { id: number; username: string; email: string, role_id:number }>(null);

  const loginUser = async (email: string, password: string) => {
    try {
      const data = await login(email, password);
      token.value = data.token;
      user.value = email;
      localStorage.setItem("token", token.value);
      await fetchUserProfile();
    } catch (error) {
      console.error("Erreur de connexion", error);
      throw new Error("Identifiants incorrects");
    }
  };
  /* */

  /**Fetch User Profile */
  const fetchUserProfile = async () => {
    if (!token.value) return;
    try {
      const userData = await getCurrentUser(token.value);
      ObjUser.value = userData;
    } catch (error) {
      console.error("Erreur lors de la récupération de l'utilisateur", error);
    }
  };


  const checkEmailExists = async (email: string): Promise<boolean> => {
    try {
      const response = await checkEmail(email); // Nous allons créer cette fonction dans api/auth.ts
      return response.exists; // Supposons que l'API retourne { exists: true/false }
    } catch (error) {
      console.error("Erreur lors de la vérification de l'email", error);
      return false;
    }
  };

  const registerUser = async (username: string, email:string, password: string) => {
    try {
      await register(username, email, password);
    } catch (error) {
      console.error("Erreur d'inscription", error);
      throw new Error("Erreur d'inscription");
    }
  };

  const logout = () => {
    token.value = "";
    user.value = null;
    localStorage.removeItem("token");
  };

  return { token, user, loginUser, registerUser, logout, checkEmailExists, fetchUserProfile, ObjUser };
});

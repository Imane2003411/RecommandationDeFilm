//const API_URL = "http://127.0.0.1:5000";
const API_URL = "http://localhost:5000";



export const checkEmail = async (email: string) => {
  try {
    const url = new URL(`${API_URL}/auth/check-email`);
    url.searchParams.append('email', email);

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la vérification de l\'email:', error);
    throw error;
  }
};

/** 
 * Envoie une requête de connexion à l'API Flask.
 * @param email Email de l'utilisateur.
 * @param password Mot de passe.
 * @returns Un objet contenant le token d'accès.
 */
export async function login(email: string, password: string) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error("Identifiants incorrects");
  }

  return await response.json();
}

/**
 * Envoie une requête d'inscription à l'API Flask.
 * @param username Nom d'utilisateur.
 * @param password Mot de passe.
 * @param email email de l'utilisateur.
 * @returns Un message de confirmation.
 */
export async function register(username: string, email: string, password: string) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Erreur d'inscription");
  }

  return await response.json();
}

/**
 * Vérifie si l'utilisateur est authentifié en validant le token.
 * @returns Un booléen indiquant si l'utilisateur est connecté.
 */
export function isAuthenticated(): boolean {
  const token = localStorage.getItem("token");
  return !!token;
}

export async function getCurrentUser(token: string) {
  const response = await fetch(`${API_URL}/auth/me`, {
    method: 'GET',
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json",
     "Authorization": `Bearer ${token}`
    },
  });

  if (!response.ok) {
    throw new Error("Échec de récupération des infos utilisateur");
  }

  return await response.json();
}




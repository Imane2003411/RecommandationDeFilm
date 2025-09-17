<template>
  <div class="login-page d-flex align-items-center justify-content-center">
    <div class="login-box p-5 shadow-lg">
      <h2 class="text-center mb-4">Heureux de vous revoir !</h2>
      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label for="identifier" class="form-label">Email</label>
          <input v-model="identifier" type="text" class="form-control" placeholder="Votre email" required />
        </div>
        <div class="mb-3">
          <label for="password" class="form-label">Mot de passe</label>
          <input v-model="password" type="password" class="form-control" placeholder="********" required />
        </div>
        <button type="submit" class="btn btn-danger w-100">Se connecter</button>
      </form>
      <p v-if="errorMessage" class="text-danger mt-3 text-center">{{ errorMessage }}</p>
      <p class="text-center mt-3">
        Nouveau sur Netflix ?
        <router-link to="/register" class="text-white">Inscrivez-vous</router-link>
      </p>
    </div>
  </div>
  
</template>

<script setup lang="ts">
  import { ref, onMounted } from "vue";
  import { useRoute, useRouter } from "vue-router";
  import { useAuthStore } from "@/store/auth";

  const route = useRoute();
  const router = useRouter();
  const authStore = useAuthStore();

  const identifier = ref("");
  const password = ref("");
  const errorMessage = ref("");

  // Pré-remplir l'email si présent dans l'URL
  onMounted(() => {
    if (route.query.email) {
      identifier.value = route.query.email as string;
    }
  });

  const handleLogin = async () => {
    try {
      await authStore.loginUser(identifier.value, password.value);
      router.push("/films");
    } catch (error) {
      errorMessage.value = "Échec de la connexion. Veuillez vérifier vos informations.";
    }
  };
</script>

<style scoped>
  .login-page {
    height: 100vh;
    background: url('@/assets/img/header-img.jpg') center/cover no-repeat;
    animation: fadeIn 1.5s ease-in-out;
  }

  .login-box {
    background: rgba(0, 0, 0, 0.8);
    border-radius: 10px;
    color: white;
    width: 100%;
    max-width: 400px;
    backdrop-filter: blur(10px);
    animation: slideIn 1s ease-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }

    to {
      opacity: 1;
    }
  }

  @keyframes slideIn {
    from {
      transform: translateY(-50px);
      opacity: 0;
    }

    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
</style>

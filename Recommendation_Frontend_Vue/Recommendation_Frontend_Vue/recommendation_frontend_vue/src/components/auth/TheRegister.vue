<template>
  <div class="register-page d-flex align-items-center justify-content-center">
    <div class="register-box p-5 shadow-lg">
      <h2 class="text-center mb-4">Rejoignez-nous !</h2>
      <form @submit.prevent="registerUser">
        <div class="mb-3">
          <label for="username" class="form-label">Nom d'utilisateur</label>
          <input v-model="username" type="text" class="form-control" placeholder="Votre pseudo" required />
        </div>
        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <input v-model="email" type="text" class="form-control" placeholder="Votre adresse mail" required />
        </div>
        <div class="mb-3">
          <label for="password" class="form-label">Mot de passe</label>
          <input v-model="password" type="password" class="form-control" placeholder="********" required />
        </div>
        <div class="mb-3">
          <label for="confirmPassword" class="form-label">Confirmez le mot de passe</label>
          <input v-model="confirmPassword" type="password" class="form-control" placeholder="********" required />
        </div>
        <button type="submit" class="btn btn-danger w-100">S'inscrire</button>
      </form>
      <p v-if="errorMessage" class="text-danger mt-3 text-center">{{ errorMessage }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from "vue";
  import { useAuthStore } from "@/store/auth";
  import { useRouter } from "vue-router";

  const username = ref("");
  const password = ref("");
  const email = ref("");
  const confirmPassword = ref("");
  const authStore = useAuthStore();
  const router = useRouter();
  const errorMessage = ref("");

  const registerUser = async () => {
    if (password.value !== confirmPassword.value) {
      errorMessage.value = "Les mots de passe ne correspondent pas.";
      return;
    }
    try {
      await authStore.registerUser(username.value, email.value, password.value);
      router.push("/login");
    } catch (error) {
      errorMessage.value = "Inscription échouée. Veuillez réessayer.";
    }
  };
</script>

<style scoped>
  .register-page {
    height: 100vh;
    background: url('/src/assets/img/header-img.jpg') center/cover no-repeat;
    animation: fadeIn 1.5s ease-in-out;
  }

  .register-box {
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

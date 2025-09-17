<!-- src/views/Settings.vue -->
<template>
  <div class="bg-dark min-vh-100 text-light d-flex flex-column">
    <!-- Navigation -->
    <TheNavBar />

    <!-- Formulaire de paramètres -->
    <main class="flex-grow-1 d-flex align-items-center justify-content-center">
      <div class="container py-5">
        <div class="card bg-secondary bg-opacity-25 text-light shadow-lg mx-auto" style="max-width: 600px;">
          <div class="card-body">
            <h2 class="card-title h4 mb-4 border-bottom pb-2">Modifier les paramètres du compte</h2>
            <form @submit.prevent="updateProfile">
              <div class="mb-3">
                <label class="form-label">Nom d'utilisateur</label>
                <input v-model="form.username"
                       type="text"
                       class="form-control bg-dark text-light border-secondary"
                       required />
              </div>

              <div class="mb-3">
                <label class="form-label">Email</label>
                <input v-model="form.email"
                       type="email"
                       class="form-control bg-dark text-light border-secondary"
                       required />
              </div>

              <div class="mb-3">
                <label class="form-label">Nouveau mot de passe</label>
                <input v-model="form.password"
                       type="password"
                       class="form-control bg-dark text-light border-secondary" />
              </div>

              <button type="submit" class="btn btn-primary w-100">Enregistrer</button>
            </form>

            <div class="mt-4">
              <div v-if="successMessage" class="alert alert-success p-2 py-1">
                {{ successMessage }}
              </div>
              <div v-if="errorMessage" class="alert alert-danger p-2 py-1">
                {{ errorMessage }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <TheFooter />
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted } from "vue";
  import { useAuthStore } from "@/store/auth";
  import TheNavBar from "@/components/TheNavBar.vue";
  import TheFooter from "@/components/TheFooter.vue";

  const auth = useAuthStore();

  const form = ref({
    username: "",
    email: "",
    password: "",
  });

  const successMessage = ref("");
  const errorMessage = ref("");

  onMounted(async () => {
    await auth.fetchUserProfile();
    if (auth.ObjUser) {
      form.value.username = auth.ObjUser.username;
      form.value.email = auth.ObjUser.email;
    }
  });

  const updateProfile = async () => {
    successMessage.value = "";
    errorMessage.value = "";

    try {
      const response = await fetch("http://localhost:5000/auth/update_profile", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${auth.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form.value),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Erreur de mise à jour");
      }

      successMessage.value = "Profil mis à jour avec succès.";
      auth.fetchUserProfile();
    } catch (error: any) {
      errorMessage.value = error.message || "Une erreur est survenue.";
    }
  };
</script>

<!-- src/views/Profile.vue -->
<template>
  <div class="bg-dark min-vh-100 text-light d-flex flex-column">
    <!-- Navigation -->
    <TheNavBar />

    <!-- Profil -->
    <main class="flex-grow-1 d-flex align-items-center justify-content-center">
      <div class="container py-5">
        <div class="card bg-secondary bg-opacity-25 text-light shadow-lg mx-auto" style="max-width: 600px;">
          <div class="card-body">
            <h2 class="card-title h3 mb-4 border-bottom pb-2">Mon Profil</h2>

            <div v-if="auth.ObjUser">
              <p class="mb-2">
                <i class="bi bi-person-fill me-2"></i>
                <strong>Nom d'utilisateur :</strong> {{ auth.ObjUser.username }}
              </p>
              <p class="mb-2">
                <i class="bi bi-envelope-fill me-2"></i>
                <strong>Email :</strong> {{ auth.ObjUser.email }}
              </p>
              <p class="mb-2">
                <i class="bi bi-hash me-2"></i>
                <strong>ID :</strong> {{ auth.ObjUser.id }}
              </p>
              <p class="mb-0">
                <i class="bi bi-person-badge-fill me-2"></i>
                <strong>Rôle :</strong> {{ auth.ObjUser.role_id === 2 ? 'Administrateur' : 'Client' }}
              </p>
            </div>

            <div v-else>
              <div class="text-center">
                <div class="spinner-border text-light" role="status">
                  <span class="visually-hidden">Chargement...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Pied de page -->
    <TheFooter />
  </div>
</template>

<script setup lang="ts">
  import { onMounted } from "vue";
  import { useAuthStore } from "@/store/auth";
  import TheNavBar from "@/components/TheNavBar.vue";
  import TheFooter from "@/components/TheFooter.vue";

  const auth = useAuthStore();

  onMounted(() => {
    if (!auth.ObjUser) {
      auth.fetchUserProfile();
    }
  });
</script>

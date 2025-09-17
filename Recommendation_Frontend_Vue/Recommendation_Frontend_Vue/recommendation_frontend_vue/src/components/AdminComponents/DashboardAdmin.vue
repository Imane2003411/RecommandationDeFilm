<template>
  <div>
    <h1 class="text-3xl font-bold mb-6">Tableau de bord</h1>

    <!-- Cartes de statistiques -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div v-for="stat in stats"
           :key="stat.label"
           class="bg-white p-4 rounded-lg shadow">
        <h3 class="text-gray-500">{{ stat.label }}</h3>
        <p class="text-2xl font-bold">{{ stat.value }}</p>
      </div>
    </div>

    <!-- Derniers films ajoutés -->
    <div class="bg-white p-6 rounded-lg shadow">
      <h2 class="text-xl font-semibold mb-4">Derniers films ajoutés</h2>
      <table class="min-w-full">
        <thead>
          <tr class="border-b">
            <th class="text-left py-2">Titre</th>
            <th class="text-left py-2">Date d'ajout</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="movie in recentMovies"
              :key="movie.id"
              class="border-b">
            <td class="py-2">{{ movie.title }}</td>
            <td class="py-2">{{ movie.added }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
  interface Stat {
    label: string;
    value: string;
  }

  interface Movie {
    id: number;
    title: string;
    added: string;
  }

  const stats: Stat[] = [
    { label: "Films total", value: "1,234" },
    { label: "Utilisateurs", value: "567" },
    { label: "Recommandations", value: "8,901" },
    { label: "Notes moyennes", value: "4.2 ★" },
  ];

  const recentMovies: Movie[] = [
    { id: 1, title: "Inception", added: "2023-10-01" },
    { id: 2, title: "The Dark Knight", added: "2023-09-28" },
  ];
</script>

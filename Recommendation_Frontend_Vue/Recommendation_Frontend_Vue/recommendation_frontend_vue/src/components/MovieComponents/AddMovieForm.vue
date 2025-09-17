<template>
  <div class="container mt-4">
    <h2 class="mb-4">Ajouter un film</h2>
    <form @submit.prevent="submitForm" enctype="multipart/form-data">
      <div class="mb-3">
        <label class="form-label">Titre</label>
        <input v-model="form.title" type="text" class="form-control" required>
      </div>

      <div class="mb-3">
        <label class="form-label">Année de sortie</label>
        <input v-model="form.release_year" type="number" class="form-control">
      </div>

      <div class="mb-3">
        <label class="form-label">Note</label>
        <input v-model="form.rating" type="number" step="0.1" class="form-control">
      </div>

      <div class="mb-3">
        <label class="form-label">Description</label>
        <textarea v-model="form.description" class="form-control"></textarea>
      </div>

      <div class="mb-3">
        <label class="form-label">Affiche</label>
        <input @change="handleFileUpload" type="file" class="form-control" accept="image/*">
      </div>

      <div class="mb-3">
        <label class="form-label">Vidéo</label>
        <input @change="handleVideoUpload" type="file" class="form-control" accept="video/*">
      </div>

      <div class="mb-3">
        <label class="form-label">Réalisateur</label>
        <input v-model="form.director" type="text" class="form-control" required>
      </div>

      <div class="mb-3">
        <label class="form-label">Acteurs (séparés par virgule)</label>
        <input v-model="actorsInput" type="text" class="form-control">
      </div>

      <div class="mb-3">
        <label class="form-label">Genres (séparés par virgule)</label>
        <input v-model="genresInput" type="text" class="form-control">
      </div>

      <button type="submit" class="btn btn-primary">Ajouter le film</button>
    </form>

    <div v-if="successMessage" class="alert alert-success mt-3">
      {{ successMessage }}
    </div>
    <div v-if="errorMessage" class="alert alert-danger mt-3">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue'

  const form = ref({
    title: '',
    release_year: '',
    rating: '',
    description: '',
    poster: null,
    video: null,
    director: '',
  })

  const actorsInput = ref('')
  const genresInput = ref('')
  const successMessage = ref('')
  const errorMessage = ref('')

  function handleFileUpload(event) {
    form.value.poster = event.target.files[0]
  }

  function handleVideoUpload(event) {
    form.value.video = event.target.files[0]
  }

  async function submitForm() {
    const formData = new FormData()
    formData.append('title', form.value.title)
    formData.append('release_year', form.value.release_year)
    formData.append('rating', form.value.rating)
    formData.append('description', form.value.description)
    formData.append('director', form.value.director)

    if (form.value.poster) {
      formData.append('poster', form.value.poster)
    }

    if (form.value.video) {
      formData.append('video', form.value.video)
    }

    const actors = actorsInput.value.split(',').map(a => a.trim())
    const genres = genresInput.value.split(',').map(g => g.trim())

    actors.forEach(actor => formData.append('actors', actor))
    genres.forEach(genre => formData.append('genres', genre))

    try {
      const response = await fetch('http://localhost:5000/movies/full', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Erreur lors de l\'ajout du film')
      }

      const result = await response.json()
      successMessage.value = result.message
      errorMessage.value = ''
      resetForm()
    } catch (error) {
      successMessage.value = ''
      errorMessage.value = error.message
    }
  }

  function resetForm() {
    form.value = {
      title: '',
      release_year: '',
      rating: '',
      description: '',
      poster: null,
      video: null,
      director: '',
    }
    actorsInput.value = ''
    genresInput.value = ''
  }
</script>

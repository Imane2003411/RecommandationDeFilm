<template>
  <div class="modal fade" id="authModal" tabindex="-1" aria-labelledby="authModalLabel" aria-hidden="true">
    <div class="modal-dialog">
      <div class="modal-content bg-dark text-white">
        <div class="modal-header border-0">
          <h5 class="modal-title" id="authModalLabel">{{ isLogin ? 'Sign In' : 'Sign Up' }}</h5>
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="handleSubmit">
            <div class="mb-3" v-if="!isLogin">
              <label for="name" class="form-label">Name</label>
              <input 
                type="text" 
                class="form-control bg-dark text-white" 
                id="name" 
                v-model="form.name"
                required
              >
            </div>
            <div class="mb-3">
              <label for="email" class="form-label">Email</label>
              <input 
                type="email" 
                class="form-control bg-dark text-white" 
                id="email" 
                v-model="form.email"
                required
              >
            </div>
            <div class="mb-3">
              <label for="password" class="form-label">Password</label>
              <input 
                type="password" 
                class="form-control bg-dark text-white" 
                id="password" 
                v-model="form.password"
                required
              >
            </div>
            <div v-if="error" class="alert alert-danger">{{ error }}</div>
            <button type="submit" class="btn btn-danger w-100">
              {{ isLogin ? 'Sign In' : 'Sign Up' }}
            </button>
          </form>
          <div class="text-center mt-3">
            <p class="mb-0">
              {{ isLogin ? "Don't have an account?" : 'Already have an account?' }}
              <a 
                href="#" 
                class="text-danger text-decoration-none"
                @click.prevent="toggleMode"
              >
                {{ isLogin ? 'Sign Up' : 'Sign In' }}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { Modal } from 'bootstrap';

const emit = defineEmits(['auth-success']);

const isLogin = ref(true);
const error = ref('');
const form = reactive({
  name: '',
  email: '',
  password: ''
});

const toggleMode = () => {
  isLogin.value = !isLogin.value;
  error.value = '';
  form.name = '';
  form.email = '';
  form.password = '';
};

const handleSubmit = async () => {
  try {
    error.value = '';
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Here you would typically make an API call to your backend
    if (isLogin.value) {
      console.log('Logging in:', { email: form.email, password: form.password });
    } else {
      console.log('Registering:', form);
    }
    
    // Simulate successful auth
    const user = {
      id: '1',
      name: form.name || 'User',
      email: form.email
    };
    
    emit('auth-success', user);
    
    // Close modal
    const modal = Modal.getInstance(document.getElementById('authModal')!);
    modal?.hide();
    
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'An error occurred';
  }
};
</script>

<style scoped>
.form-control {
  border-color: #333;
}
.form-control:focus {
  background-color: var(--netflix-black);
  border-color: var(--netflix-red);
  box-shadow: 0 0 0 0.25rem rgba(229, 9, 20, 0.25);
  color: white;
}
</style>
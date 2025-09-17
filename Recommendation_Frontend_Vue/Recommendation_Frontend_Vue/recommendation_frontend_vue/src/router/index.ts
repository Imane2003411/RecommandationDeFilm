import {
  createRouter,
  createWebHistory,
  type RouteLocationNormalized,
  type NavigationGuardNext,
  type RouteRecordRaw
} from 'vue-router';

// ✅ Composants d'authentification
import Login from '@/components/auth/TheLogin.vue';
import Register from '@/components/auth/TheRegister.vue';

// ✅ Layout et pages utilisateur
import TheMainLayout from '@/components/layouts/MainLayout.vue';
import Films from '@/components/utilisateurComponents/TheFilms.vue';
import TheWelcome from '@/components/TheWelcome.vue';
import TheProfile from "@/COmponents/utilisateurComponents/TheProfile.vue";
import TheSettings from "@/COmponents/utilisateurComponents/TheSettings.vue";

// ✅ Layout et pages admin
import AdminLayout from '@/components/Layouts/AdminLayout.vue';
import DashboardAdmin from '@/components/AdminComponents/DashboardAdmin.vue';
import AdminSideBar from '@/components/AdminComponents/SideBar.vue';
import AdminNavBar from '@/components/AdminComponents/NavBar.vue';
import AddMovieForm from '@/components/MovieComponents/AddMovieForm.vue';
import MovieSearchTest from '@/components/MovieSearchTest.vue';

// 🔐 Vérification d'authentification
const isAuthenticated = (): boolean => {
  return localStorage.getItem('token') !== null;
};

// 🛡️ Garde d'authentification
const authGuard = (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext
): void => {
  if (!isAuthenticated()) {
    next('/welcome');
  } else {
    next();
  }
};

// 🔄 Redirection si déjà authentifié
const redirectIfAuthenticated = (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext
): void => {
  if (isAuthenticated()) {
    next('/films');
  } else {
    next();
  }
};

// 🌐 Configuration des routes
const routes: RouteRecordRaw[] = [
  // 🔓 Page d'accueil publique
  {
    path: '/movieST',
    name: 'search-results',
    component: MovieSearchTest,
    meta: { isPublic: true }
  },
  {
    path: '/welcome',
    name: 'welcome',
    component: TheWelcome,
    meta: { isPublic: true }
  },

  // 🔓 Routes d'authentification
  {
    path: '/login',
    name: 'login',
    component: Login,
    beforeEnter: redirectIfAuthenticated,
    meta: { isPublic: true }
  },
  {
    path: '/register',
    name: 'register',
    component: Register,
    beforeEnter: redirectIfAuthenticated,
    meta: { isPublic: true }
  },

  // 🔐 Routes utilisateur protégées
  {
    path: '/',
    component: Films,
    beforeEnter: authGuard,
    children: [

    ]
  },

  {
    path: '/films',
    component: Films,
    beforeEnter: authGuard,
    children: [

    ]
  },
  {
    path: "/profile",
    name: "Profile",
    component: TheProfile,
    beforeEnter: authGuard,
  },
  {
    path: "/settings",
    name: "Settings",
    component: TheSettings,
    beforeEnter: authGuard,
  },

  {
    path: '/mainlayout',
    component: TheMainLayout,
    beforeEnter: authGuard,
    children: [
      {
        path: 'films',
        name: 'films',
        component: Films
      },
      // Ajoutez d'autres routes protégées ici
    ]
  },

  // 🛠️ Routes admin protégées
  {
    path: '/admin',
    component: AdminLayout,
    beforeEnter: authGuard,
    children: [
      { path: '', name: 'dashAdmin', component: DashboardAdmin },
      { path: 'sidebar', name: 'sidebar', component: AdminSideBar },
      { path: 'navbar', name: 'navbar', component: AdminNavBar },
      { path: 'addmovie', name: 'addmovie', component: AddMovieForm },
      

    ]
  },

  // 🔀 Redirection racine intelligente
  {
    path: '/',
    redirect: () => ({
      path: isAuthenticated() ? '/films' : '/welcome'
    })
  },

  // 🚫 Gestion des 404
  {
    path: '/:pathMatch(.*)*',
    redirect: () => ({
      path: isAuthenticated() ? '/films' : '/welcome'
    })
  }
];

// 🚀 Création du routeur
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;

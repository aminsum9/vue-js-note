import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AddNote from '../views/AddNote.vue'
import DetailNote from '../views/DetailNote.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/:keyword',
    name: 'home-search',
    component: HomeView
  },
  {
    path: '/add-note',
    name: 'AddNote',
    component: AddNote
  },
  {
    path: '/detail/:id',
    name: 'DetailNote',
    component: DetailNote
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router

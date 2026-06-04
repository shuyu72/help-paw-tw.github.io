import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router' // 👈 匯入 Vue Router 官方提供的型別
import HomeView from '../views/HomeView.vue'   // 假設你有一個首頁元件

// 1. 定義路由表，並加上 RouteRecordRaw[] 型別，確保路徑設定沒寫錯
const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    // 建議使用動態載入（Lazy Loading），這樣打包時檔案會分開，載入速度更快
    component: () => import('../views/AboutView.vue') 
  },
  {
    // 萬用路由（404 頁面）：當使用者亂打網址時，引導回首頁或 404 頁面
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    redirect: '/'
  }
]

// 2. 建立路由實例
const router = createRouter({
  // 👈 關鍵：改用 createWebHashHistory，網址會變成含有 /#/ 的形式
  // import.meta.env.BASE_URL 會自動對應到你在 vite.config.ts 設定的 base 路徑
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes
})

export default router
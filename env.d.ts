/// <reference types="vite/client" />

// 告訴 TypeScript：只要看到 .vue 結尾的檔案，都把它當作一個 Vue 元件組件來看待
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
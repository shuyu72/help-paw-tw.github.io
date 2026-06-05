<template>
<h1>🐾 待認養流浪動物列表</h1>
  <div class="container">
    <div class="animal-grid">
      
      <Card 
        v-for="animal in animalList" 
        :key="animal.animal_id" 
        :animal="animal" 
      />
      
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Card from './components/Card.vue'
import type { AnimalData } from './types/animal'

// 初始設定為空陣列
const animalList = ref<AnimalData[]>([])
const loading = ref(true)

// 網頁掛載完成後執行讀檔
onMounted(async () => {
  try {
    // 💡 關鍵：import.meta.env.BASE_URL 可以確保部署到 GitHub Pages 時路徑不會壞掉
    const response = await fetch(`${import.meta.env.BASE_URL}data/animals.json`)
    if (!response.ok) throw new Error('讀取檔案失敗')
    
    // 將 JSON 資料寫入 ref
    animalList.value = await response.json()
  } catch (error) {
    console.error('發生錯誤:', error)
  } finally {
    loading.value = false
  }
})
</script>
<style scoped>
.container {
  max-width: 1200px;  /* 限制最大寬度，讓大螢幕左右留白更舒適 */
  margin: 0 auto;     /* 區塊置中 */
  padding: 40px 20px; /* 上下左右留點呼吸空間 */
}

h1 {
  text-align: center;
  color: #334155;
  margin-bottom: 40px;
  font-weight: bold;
}

/* 🎯 關鍵：一列 3 個的 RWD 網格系統 */
.animal-grid {
  display: grid;
  /* 預設在桌面大螢幕：固定平分 3 等份，間距 24px */
  grid-template-columns: repeat(3, 1fr); 
  gap: 24px;
  width: 100%;
}

/* 📱 平板與手機版調整（響應式設計） */
@media (max-width: 1024px) {
  .animal-grid {
    /* 平板尺寸（例如 iPad）：一列變 2 個 */
    grid-template-columns: repeat(2, 1fr); 
  }
}

@media (max-width: 640px) {
  .animal-grid {
    /* 手機尺寸：一列變 1 個 */
    grid-template-columns: 1fr; 
  }
}
</style>
<template>
  <div class="container">
    <h1>🐾 待認養流浪動物列表</h1>
    
    <div class="filter-section">
      <h3>我想要認養：</h3>
      <input type="checkbox" value="F" v-model="filterSex" id="female"/>
      <label for="female">女生</label>
      <input type="checkbox" value="M" v-model="filterSex" id="male"/>
      <label for="male">男生</label> 

      <h3>的：</h3>
      <input type="checkbox" value="貓" v-model="filterKind" id="cat"/>
      <label for="cat">貓咪</label>
      <input type="checkbox" value="狗" v-model="filterKind" id="dog"/>
      <label for="dog">狗狗</label> 
      <br/>
      <input type="checkbox" v-model="onlyHasImage" id="hasImg"/>
      <label for="hasImg">我只想看有圖片的</label>
    </div>

    <div class="animal-grid">
      <Card 
        v-for="animal in filteredList" 
        :key="animal.animal_id" 
        :animal="animal" 
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import Card from './components/Card.vue'
import type { AnimalData } from './types/animal'

// 初始設定為空陣列
const animalList = ref<AnimalData[]>([])
const loading = ref(true)
const filterSex = ref([])       
const filterKind = ref([])      
const onlyHasImage = ref(false) 

// 網頁掛載完成後執行讀檔
onMounted(async () => {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}data/animals.json`)
    if (!response.ok) throw new Error('讀取檔案失敗')
    
    

    animalList.value = await response.json()
  } catch (error) {
    console.error('發生錯誤:', error)
  } finally {
    loading.value = false
  }
})

const filteredList = computed(() => {
  return animalList.value.filter(animal => {
    
    const matchSex = filterSex.value.length === 0 || filterSex.value.includes(animal.animal_sex)
    
    const matchKind = filterKind.value.length === 0 || filterKind.value.includes(animal.animal_kind)
    
    const matchImage = !onlyHasImage.value || (animal.album_file && animal.album_file.trim() !== '')

    return matchSex && matchKind && matchImage
  })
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


.animal-grid {
  display: grid;
  /* 預設在桌面大螢幕：固定平分 3 等份，間距 24px */
  grid-template-columns: repeat(3, 1fr); 
  gap: 24px;
  width: 100%;
}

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
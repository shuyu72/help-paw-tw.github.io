<template>
  <div class="container">  
    <div class="animal-grid">
    <div class="animal-card">
    <div class="card-image">
      <img 
        :src="animal.album_file || defaultImage" 
        :alt="animal.animal_Variety"
        loading="lazy"
      />
      <span class="status-badge" :class="animal.animal_status.toLowerCase()">
        {{ animal.animal_status === 'OPEN' ? '開放認養' : animal.animal_status }}
      </span>
    </div>

    <div class="card-content">
      <div class="card-header">
        <h3 class="variety">{{ formattedVariety }}</h3>
        <span class="gender-icon" :class="animal.animal_sex">
          {{ genderText }}
        </span>
      </div>

      <div class="tags">
        <span class="tag age">{{ ageText }}</span>
        <span class="tag bodytype">{{ bodytypeText }}</span>
        <span class="tag color">{{ animal.animal_colour }}</span>
      </div>

      <hr class="divider" />

      <div class="info-list">
        <p><strong>收容編號：</strong>{{ animal.animal_subid }}</p>
        <p><strong>發現地點：</strong>{{ animal.animal_foundplace || '未登記' }}</p>
        <p><strong>是否結紮：</strong>{{ animal.animal_sterilization === 'T' ? '已結紮' : '未結紮' }}</p>
        <p><strong>狂犬病疫苗：</strong>{{ animal.animal_bacterin === 'T' ? '已施打' : '未施打' }}</p>
        <p><strong>目前位置：</strong>{{ animal.animal_place }}</p>
      </div>
    </div>

    <div class="card-footer">
      <a :href="'tel:' + animal.shelter_tel" class="contact-btn">
        📞 電話諮詢
      </a>
    </div>
  </div>
  </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { AnimalData } from '../types/animal' // 引用剛剛定義的型別

// 定義 Props 接收外部傳入的流浪動物資料
const props = defineProps<{
  animal: AnimalData
}>()

// 沒照片時的預設替代圖
const defaultImage = 'https://placehold.co/400x300?text=No+Image'

// 1. 去除品種名稱前後多餘的空格
const formattedVariety = computed(() => props.animal.animal_Variety.trim())

// 2. 性別轉換
const genderText = computed(() => {
  if (props.animal.animal_sex === 'M') return '♂ 男生'
  if (props.animal.animal_sex === 'F') return '♀ 女生'
  return '❓ 未知'
})

// 3. 年齡轉換
const ageText = computed(() => props.animal.animal_age === 'ADULT' ? '成年' : '幼年')

// 4. 體型轉換
const bodytypeText = computed(() => {
  const map: Record<string, string> = { MINI: '迷你', SMALL: '小型', MEDIUM: '中型', LARGE: '大型' }
  return (map[props.animal.animal_bodytype] || '未知') + '體型'
})
</script>
<style scoped>
.animal-card {
  width: 100%;
  max-width: 350px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease;
}

.animal-card:hover {
  transform: translateY(-5px);
}

.card-image {
  position: relative;
  width: 100%;
  height: 220px;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.status-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: #22c55e;
  color: white;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
}

.card-content {
  padding: 16px;
  flex-grow: 1;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.variety {
  margin: 0;
  font-size: 20px;
  color: #1e293b;
}

.gender-icon.M { color: #3b82f6; }
.gender-icon.F { color: #ec4899; }

.tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.tag {
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 6px;
  background: #f1f5f9;
  color: #64748b;
}

.divider {
  border: 0;
  border-top: 1px solid #e2e8f0;
  margin: 16px 0;
}

.info-list p {
  margin: 6px 0;
  font-size: 13px;
  color: #475569;
  line-height: 1.5;
}

.card-footer {
  padding: 12px 16px;
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
}

.contact-btn {
  display: block;
  text-align: center;
  background: #f97316;
  color: white;
  text-decoration: none;
  padding: 10px;
  border-radius: 8px;
  font-weight: bold;
  transition: background 0.2s;
}

.contact-btn:hover {
  background: #ea580c;
}
</style>
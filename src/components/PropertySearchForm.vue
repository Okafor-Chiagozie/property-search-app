<script setup>
import { reactive } from 'vue'
import { Search, Refresh } from '@element-plus/icons-vue'

const props = defineProps({
  loading: Boolean
})

const emit = defineEmits(['search', 'clear'])

const form = reactive({
  name: '',
  bedrooms: null,
  bathrooms: null,
  storeys: null,
  garages: null,
  price_min: null,
  price_max: null
})

const handleSearch = () => {
  // Filter out null/empty values
  const cleanFilters = Object.fromEntries(
    Object.entries(form).filter(([_, v]) => v !== null && v !== '')
  )
  emit('search', cleanFilters)
}

const handleClear = () => {
  Object.keys(form).forEach(key => (form[key] = key === 'name' ? '' : null))
  emit('clear')
}
</script>

<template>
  <el-card class="glass-card search-card">
    <template #header>
      <div class="card-header">
        <span class="header-title">Search Properties</span>
        <el-button :icon="Refresh" @click="handleClear" plain>Clear Filters</el-button>
      </div>
    </template>

    <el-form :model="form" label-position="top" @submit.prevent="handleSearch">
      <el-row :gutter="20">
        <!-- Name Search -->
        <el-col :xs="24" :sm="12" :md="8">
          <el-form-item label="Property Name">
            <el-input 
              v-model="form.name" 
              placeholder="e.g. The Victoria" 
              clearable 
              :prefix-icon="Search"
            />
          </el-form-item>
        </el-col>

        <!-- Bedrooms -->
        <el-col :xs="12" :sm="6" :md="4">
          <el-form-item label="Bedrooms">
            <el-input-number 
              v-model="form.bedrooms" 
              :min="0" 
              :max="10" 
              class="w-full"
              placeholder="All"
            />
          </el-form-item>
        </el-col>

        <!-- Bathrooms -->
        <el-col :xs="12" :sm="6" :md="4">
          <el-form-item label="Bathrooms">
            <el-input-number 
              v-model="form.bathrooms" 
              :min="0" 
              :max="10" 
              class="w-full"
              placeholder="All"
            />
          </el-form-item>
        </el-col>

        <!-- Storeys -->
        <el-col :xs="12" :sm="6" :md="4">
          <el-form-item label="Storeys">
            <el-input-number 
              v-model="form.storeys" 
              :min="0" 
              :max="5" 
              class="w-full"
              placeholder="All"
            />
          </el-form-item>
        </el-col>

        <!-- Garages -->
        <el-col :xs="12" :sm="6" :md="4">
          <el-form-item label="Garages">
            <el-input-number 
              v-model="form.garages" 
              :min="0" 
              :max="5" 
              class="w-full"
              placeholder="All"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20" class="mt-4">
        <!-- Price Range -->
        <el-col :xs="24" :sm="12" :md="8">
          <el-form-item label="Min Price">
            <el-input-number 
              v-model="form.price_min" 
              :min="0" 
              :step="10000"
              class="w-full"
              placeholder="0"
              :formatter="(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
              :parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
            />
          </el-form-item>
        </el-col>

        <el-col :xs="24" :sm="12" :md="8">
          <el-form-item label="Max Price">
            <el-input-number 
              v-model="form.price_max" 
              :min="0" 
              :step="10000"
              class="w-full"
              placeholder="Infinity"
              :formatter="(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
              :parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
            />
          </el-form-item>
        </el-col>

        <el-col :xs="24" :sm="24" :md="8" class="search-btn-col">
          <el-form-item label="&nbsp;">
            <el-button 
              type="primary" 
              size="large" 
              :icon="Search" 
              :loading="loading"
              @click="handleSearch"
              class="w-full search-btn"
            >
              Search Properties
            </el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </el-card>
</template>

<style scoped>
.search-card {
  margin-bottom: 2rem;
  border-radius: 12px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
}

.w-full {
  width: 100% !important;
}

.mt-4 {
  margin-top: 1rem;
}

.search-btn-col {
  display: flex;
  align-items: flex-end;
}

.search-btn {
  height: 40px;
  font-weight: 600;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.search-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
}

:deep(.el-input-number .el-input__inner) {
  text-align: left;
}
</style>

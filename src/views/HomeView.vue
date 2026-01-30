<script setup>
import { ref, onMounted } from 'vue'
import { PropertyService } from '@/services/api'
import PropertySearchForm from '@/components/PropertySearchForm.vue'
import PropertyResultsTable from '@/components/PropertyResultsTable.vue'
import { ElMessage } from 'element-plus'

const properties = ref([])
const loading = ref(false)
const filtersApplied = ref({})

const fetchProperties = async (params = {}) => {
  loading.value = true
  try {
    const response = await PropertyService.search(params)
    properties.value = response.data.data
    filtersApplied.value = response.data.meta.filters_applied
  } catch (error) {
    console.error('Error fetching properties:', error)
    ElMessage.error({
      message: 'Failed to fetch properties. Please ensure the backend is running.',
      duration: 5000
    })
  } finally {
    loading.value = false
  }
}

const handleSearch = (filters) => {
  fetchProperties(filters)
}

const handleClear = () => {
  fetchProperties()
}

// Initial fetch
onMounted(() => {
  fetchProperties()
})
</script>

<template>
  <div class="home-view container">
    <div class="hero-section">
      <h1 class="hero-title">Find Your Dream <span class="text-primary">Property</span></h1>
      <p class="hero-subtitle">Search through our exclusive collection of luxury villas, modern apartments, and cozy cottages.</p>
    </div>

    <PropertySearchForm 
      :loading="loading" 
      @search="handleSearch" 
      @clear="handleClear" 
    />

    <div class="results-header" v-if="Object.keys(filtersApplied).length > 0">
      <h2 class="section-title">Search Results</h2>
      <div class="filter-tags">
        <el-tag 
          v-for="(value, key) in filtersApplied" 
          :key="key" 
          class="filter-tag"
          round
          effect="light"
        >
          <span class="tag-label">{{ key }}:</span> {{ value }}
        </el-tag>
      </div>
    </div>
    <h2 v-else class="section-title">All Properties</h2>

    <PropertyResultsTable 
      :properties="properties" 
      :loading="loading" 
    />
  </div>
</template>

<style scoped>
.hero-section {
  text-align: center;
  margin-bottom: 3rem;
}

.hero-title {
  font-size: 3rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.125rem;
  color: #64748b;
  max-width: 600px;
  margin: 0 auto;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1.5rem;
}

.results-header {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 1rem;
}

.filter-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-tag {
  text-transform: capitalize;
}

.tag-label {
  font-weight: 600;
  margin-right: 4px;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.25rem;
  }
}
</style>

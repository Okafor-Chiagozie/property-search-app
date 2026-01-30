<script setup>
import { User, House, Timer } from '@element-plus/icons-vue'

const props = defineProps({
  properties: {
    type: Array,
    required: true,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
}
</script>

<template>
  <div class="results-container">
    <el-table 
      v-loading="loading"
      :data="properties" 
      style="width: 100%" 
      class="property-table glass-card"
      header-cell-class-name="table-header"
      empty-text="No properties match your search criteria"
    >
      <!-- Property Name -->
      <el-table-column prop="name" label="Property Name" min-width="200">
        <template #default="scope">
          <div class="property-name-cell">
            <el-icon class="property-icon"><House /></el-icon>
            <span class="property-name-text">{{ scope.row.name }}</span>
          </div>
        </template>
      </el-table-column>

      <!-- Price -->
      <el-table-column prop="price" label="Price" min-width="120" sortable>
        <template #default="scope">
          <span class="price-text">{{ formatPrice(scope.row.price) }}</span>
        </template>
      </el-table-column>

      <!-- Bedrooms -->
      <el-table-column prop="bedrooms" label="Bedrooms" width="100" align="center" sortable />

      <!-- Bathrooms -->
      <el-table-column prop="bathrooms" label="Bathrooms" width="120" align="center" sortable />

      <!-- Storeys -->
      <el-table-column prop="storeys" label="Storeys" width="100" align="center" sortable />

      <!-- Garages -->
      <el-table-column prop="garages" label="Garages" width="100" align="center" sortable />

      <!-- Empty State Customization -->
      <template #empty>
        <el-empty 
          v-if="!loading"
          description="We couldn't find any properties matching your search." 
          :image-size="120"
        >
          <template #extra>
            <p class="empty-hint">Try adjusting your filters or clearing them to see more results.</p>
          </template>
        </el-empty>
      </template>
    </el-table>

    <div v-if="properties.length > 0" class="results-meta">
      Showing {{ properties.length }} properties
    </div>
  </div>
</template>

<style scoped>
.results-container {
  margin-top: 1rem;
}

.property-table {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

:deep(.table-header) {
  background-color: #f1f5f9 !important;
  color: #475569;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
}

.property-name-cell {
  display: flex;
  align-items: center;
  gap: 12px;
}

.property-icon {
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
  padding: 8px;
  border-radius: 8px;
}

.property-name-text {
  font-weight: 600;
  color: #1e293b;
}

.price-text {
  font-weight: 700;
  color: #059669;
}

.results-meta {
  margin-top: 1rem;
  text-align: right;
  font-size: 0.875rem;
  color: #64748b;
  font-weight: 500;
}

.empty-hint {
  color: #94a3b8;
  max-width: 300px;
  margin: 0 auto;
}

/* Row Hover Effect */
:deep(.el-table__row) {
  transition: all 0.2s ease;
}

:deep(.el-table__row:hover) {
  background-color: #f8fafc !important;
}
</style>

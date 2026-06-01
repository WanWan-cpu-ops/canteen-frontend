<template>
  <div class="dashboard">
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <el-statistic title="菜品总数" :value="stats.totalDishes">
            <template #suffix>道</template>
          </el-statistic>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <el-statistic title="评价总数" :value="stats.totalReviews">
            <template #suffix>条</template>
          </el-statistic>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <el-statistic title="用户总数" :value="stats.totalUsers">
            <template #suffix>人</template>
          </el-statistic>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <el-statistic title="平均评分" :value="stats.avgRating" :precision="1">
            <template #suffix>分</template>
          </el-statistic>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>菜品评分排行 TOP10</span>
          </template>
          <div ref="rankingChartRef" class="chart"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>评价趋势</span>
          </template>
          <div ref="trendChartRef" class="chart"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="24">
        <el-card>
          <template #header>
            <span>食堂对比分析</span>
          </template>
          <div ref="comparisonChartRef" class="chart" style="height: 400px"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import { getDashboardStats, getDishRanking, getReviewTrend, getCanteenComparison } from '@/api/admin'

const stats = reactive({
  totalDishes: 0,
  totalReviews: 0,
  totalUsers: 0,
  avgRating: 0
})

const rankingChartRef = ref(null)
const trendChartRef = ref(null)
const comparisonChartRef = ref(null)

let rankingChart = null
let trendChart = null
let comparisonChart = null

const loadStats = async () => {
  try {
    const res = await getDashboardStats()
    Object.assign(stats, res.data)
  } catch (error) {
    console.error('Failed to load stats:', error)
  }
}

const loadRankingChart = async () => {
  try {
    const res = await getDishRanking({ limit: 10 })
    const data = res.data || []
    
    rankingChart = echarts.init(rankingChartRef.value)
    rankingChart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'value',
        name: '评分'
      },
      yAxis: {
        type: 'category',
        data: data.map(item => item.name).reverse(),
        axisLabel: { interval: 0 }
      },
      series: [{
        type: 'bar',
        data: data.map(item => item.rating).reverse(),
        itemStyle: { color: '#409eff' },
        label: { show: true, position: 'right' }
      }]
    })
  } catch (error) {
    console.error('Failed to load ranking:', error)
  }
}

const loadTrendChart = async () => {
  try {
    const res = await getReviewTrend({ days: 30 })
    const data = res.data || []
    
    trendChart = echarts.init(trendChartRef.value)
    trendChart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: data.map(item => item.date),
        boundaryGap: false
      },
      yAxis: {
        type: 'value',
        name: '评价数'
      },
      series: [{
        type: 'line',
        data: data.map(item => item.count),
        smooth: true,
        itemStyle: { color: '#67c23a' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(103, 194, 58, 0.3)' },
            { offset: 1, color: 'rgba(103, 194, 58, 0.1)' }
          ])
        }
      }]
    })
  } catch (error) {
    console.error('Failed to load trend:', error)
  }
}

const loadComparisonChart = async () => {
  try {
    const res = await getCanteenComparison()
    const data = res.data || []
    
    comparisonChart = echarts.init(comparisonChartRef.value)
    comparisonChart.setOption({
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { data: ['菜品数量', '平均评分', '评价数量'] },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: data.map(item => item.name)
      },
      yAxis: [
        { type: 'value', name: '数量' },
        { type: 'value', name: '评分', max: 5 }
      ],
      series: [
        {
          name: '菜品数量',
          type: 'bar',
          data: data.map(item => item.dishCount),
          itemStyle: { color: '#409eff' }
        },
        {
          name: '评价数量',
          type: 'bar',
          data: data.map(item => item.reviewCount),
          itemStyle: { color: '#e6a23c' }
        },
        {
          name: '平均评分',
          type: 'line',
          yAxisIndex: 1,
          data: data.map(item => item.avgRating),
          itemStyle: { color: '#67c23a' },
          smooth: true
        }
      ]
    })
  } catch (error) {
    console.error('Failed to load comparison:', error)
  }
}

const handleResize = () => {
  rankingChart?.resize()
  trendChart?.resize()
  comparisonChart?.resize()
}

onMounted(() => {
  loadStats()
  loadRankingChart()
  loadTrendChart()
  loadComparisonChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  rankingChart?.dispose()
  trendChart?.dispose()
  comparisonChart?.dispose()
})
</script>

<style scoped>
.dashboard {
  padding: 0;
}

.stats-row {
  margin-bottom: 0;
}

.stat-card {
  text-align: center;
}

.stat-card :deep(.el-statistic) {
  padding: 20px 0;
}

.chart {
  height: 350px;
  width: 100%;
}
</style>

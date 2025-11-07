<script lang="ts">
import { MeasureData, MeasureType } from '@/services/measure';
import { computed, defineComponent, PropType, ref } from 'vue';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  PluginChartOptions,
  DatasetChartOptions,
  CoreChartOptions,
  ElementChartOptions,
  ScaleChartOptions,
  LineControllerChartOptions
} from 'chart.js';
import { Line } from 'vue-chartjs';
import { _DeepPartialObject } from 'chart.js/dist/types/utils';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default defineComponent({
  name: 'MeasureChart',
  components: { Line },
  props: {
    measureData: {
      type: Array as PropType<MeasureData[]>,
      default: () => []
    },
    measurementType: {
      type: String as PropType<MeasureType>,
      required: true
    }
  },
  setup(props) {
    const selectedRange = ref<'1h' | '1d' | '1w' | '1m' | '1y'>('1d');
    const MAX_POINTS = 1000;

    const getTimeRangeMillis = (key: string) => {
      const hour = 60 * 60 * 1000;
      switch (key) {
        case '1h': return hour;
        case '1d': return 24 * hour;
        case '1w': return 7 * 24 * hour;
        case '1m': return 30 * 24 * hour;
        case '1y': return 365 * 24 * hour;
        default: return 24 * hour;
      }
    };

    const filteredData = computed(() => {
      if (props.measureData.length === 0) return [];

      const endTime = new Date(props.measureData[props.measureData.length - 1].recordedAt).getTime();
      const startTime = endTime - getTimeRangeMillis(selectedRange.value);

      const slice = props.measureData.filter(
        m => new Date(m.recordedAt).getTime() >= startTime
      );

      // Downsample for performance
      if (slice.length > MAX_POINTS) {
        const step = Math.ceil(slice.length / MAX_POINTS);
        return slice.filter((_, i) => i % step === 0);
      }
      return slice;
    });

    const chartData = computed(() => ({
      labels: filteredData.value.map(m =>
        m.recordedAt ? new Date(m.recordedAt).toLocaleString() : ''
      ),
      datasets: [
        {
          label: props.measurementType,
          backgroundColor: '#4CAF50',
          borderColor: '#388E3C',
          tension: 0.3,
          fill: false,
          data: filteredData.value.map(m => m.value)
        }
      ]
    }));

    const chartOptions:
      _DeepPartialObject<
        CoreChartOptions<'line'> &
        ElementChartOptions<'line'> &
        PluginChartOptions<'line'> &
        DatasetChartOptions<'line'> &
        ScaleChartOptions<'line'> &
        LineControllerChartOptions
      > = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: true },
          tooltip: { mode: 'index', intersect: false }
        },
        scales: {
          x: { title: { display: true, text: 'Data e Ora' } },
          y: { title: { display: true, text: 'Valore' } }
        }
      };

    return { chartData, chartOptions, selectedRange };
  }
});
</script>

<template>
  <div class="chart-container">
    <div class="time-selector">
      <button
        v-for="range in (['1h', '1d', '1w', '1m', '1y'] as const)"
        :key="range"
        @click="selectedRange = range"
        :class="{ active: selectedRange === range }"
      >
        {{
          range === '1h' ? '1h' :
          range === '1d' ? '1 giorno' :
          range === '1w' ? '1 settimana' :
          range === '1m' ? '1 mese' :
          '1 anno'
        }}
      </button>
    </div>
    <div class="chart-wrapper">
      <Line :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>

<style scoped>
.time-selector {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.time-selector button {
  border: 1px solid #ccc;
  background: #f7f7f7;
  color: #333;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

.time-selector button:hover {
  background: #e0e0e0;
}

.time-selector button.active {
  background: #4CAF50;
  color: white;
  border-color: #388E3C;
}

.chart-wrapper {
  width: 100%;
  height: 400px;
  position: relative;
}
</style>

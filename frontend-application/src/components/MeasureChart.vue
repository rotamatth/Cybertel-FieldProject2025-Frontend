<script lang="ts">
import { MeasureData, MeasureType } from '@/services/measure';
import { defineComponent, PropType } from 'vue';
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
  data(){
    return {
      selectedRange: '1d' as '5m' | '1h' | '1d' | '1w' | '1m' | '1y',
      MAX_POINTS: 1000,
    };
  },
  computed: {
    filteredData() {
      if (this.measureData.length === 0) return [];

      const sortedData = [...this.measureData].sort(
        (a, b) => new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime()
      );

      const last: MeasureData = sortedData[sortedData.length - 1];
      const endTime = new Date(last.recordedAt).getTime();
      const startTime = endTime - this.getTimeRangeMillis(this.selectedRange);

      console.log("startTime:", new Date(startTime).toLocaleString());
      console.log("endTime:", new Date(endTime).toLocaleString());

      const slice = sortedData.filter((m: MeasureData) => {
        const time = new Date(m.recordedAt).getTime();
        return time >= startTime && time <= endTime;
      });

      if (slice.length > this.MAX_POINTS) {
        const step = Math.ceil(slice.length / this.MAX_POINTS);
        return slice.filter((_, i) => i % step === 0);
      }

      return slice;
    },

    chartData() {
      return {
        labels: this.filteredData.map(m =>
          m.recordedAt ? new Date(m.recordedAt).toLocaleString() : ''
        ),
        datasets: [
          {
            label: this.measurementType,
            backgroundColor: '#4CAF50',
            borderColor: '#388E3C',
            tension: 0.3,
            fill: false,
            data: this.filteredData.map(m => m.value)
          }
        ]
      };
    }
  },

  methods: {
    getTimeRangeMillis(key: string) {
      const hour = 60 * 60 * 1000;
      switch (key) {
        case '5m': return 5000;
        case '1h': return hour;
        case '1d': return 24 * hour;
        case '1w': return 7 * 24 * hour;
        case '1m': return 30 * 24 * hour;
        case '1y': return 365 * 24 * hour;
        default: return 24 * hour;
      }
    }
  },

  setup() {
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

    return { chartOptions };
  }
});
</script>

<template>
  <div class="chart-container">
    <div class="time-selector">
      <button
        v-for="range in (['5m', '1h', '1d', '1w', '1m', '1y'] as const)"
        :key="range"
        @click="selectedRange = range"
        :class="{ active: selectedRange === range }"
      >
        {{
          range === '5m' ? '5 minuti':
          range === '1h' ? '1 ora' :
          range === '1d' ? '1 giorno' :
          range === '1w' ? '1 settimana' :
          range === '1m' ? '1 mese' :
          '1 anno'
        }}
      </button>
    </div>
    <div class="chart-wrapper">
      <Line :key="selectedRange" :data="chartData" :options="chartOptions" />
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

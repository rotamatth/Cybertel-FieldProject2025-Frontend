<script lang="ts">
import { MeasureData, MeasureType } from '@/services/measure';
import { defineComponent, PropType, computed  } from 'vue';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { Line } from 'vue-chartjs'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

export default defineComponent({
    name: 'MeasureChart',
    components: {
        Line,
    },
    props: {
        measureData: {
            type: Array as PropType<MeasureData[]>,
            default: () => []
        },
        measurementType: {
            type: String as PropType<MeasureType>,
            required: true
        },
    },
    setup(props) {
        const chartData = computed(() => ({
        labels: props.measureData.map(m => 
            m.local_date_time ? new Date(m.local_date_time).toLocaleString() : ''
        ),
        datasets: [
            {
                label: props.measurementType,
                backgroundColor: '#f87979',
                borderColor: '#f87979',
                data: props.measureData.map(m => m.value)
            }
        ]
        }));

        const chartOptions = {
            responsive: true,
            maintainAspectRatio: false
        };

        return { chartData, chartOptions };
    }
})
</script>

<template>
    <Line :data="chartData" :options="chartOptions" />
</template>

<style scoped>
</style>
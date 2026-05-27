import { useMemo, useState } from 'react';
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
  type ChartOptions,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import type { FrictionItem } from '../../types/dashboardRegistros.types';
import './FrictionsChart.scss';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

interface FrictionsChartProps {
  items: FrictionItem[];
}

function wrapLabel(label: string, maxLength = 16): string | string[] {
  if (label.length <= maxLength) return label;

  const words = label.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  words.forEach((word) => {
    if ((currentLine + word).length > maxLength) {
      if (currentLine.trim() !== '') lines.push(currentLine.trim());
      currentLine = `${word} `;
    } else {
      currentLine += `${word} `;
    }
  });

  if (currentLine.trim() !== '') lines.push(currentLine.trim());
  return lines;
}

const FrictionsChart = ({ items }: FrictionsChartProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected = selectedIndex !== null ? items[selectedIndex] : null;

  const chartData = useMemo(
    () => ({
      labels: items.map((item) => wrapLabel(item.label)),
      datasets: [
        {
          label: 'Índice Relativo de Menciones',
          data: items.map((item) => item.value),
          backgroundColor: items.map((item) => item.color),
          borderRadius: 6,
          borderSkipped: false,
          hoverBackgroundColor: '#1E3A5F',
        },
      ],
    }),
    [items],
  );

  const options: ChartOptions<'bar'> = useMemo(
    () => ({
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      onClick: (_event, elements) => {
        if (elements.length > 0) {
          setSelectedIndex(elements[0].index);
        }
      },
      onHover: (event, chartElement) => {
        const target = event.native?.target;
        if (target instanceof HTMLElement) {
          target.style.cursor = chartElement.length > 0 ? 'pointer' : 'default';
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title(tooltipItems) {
              const label = tooltipItems[0]?.label;
              return Array.isArray(label) ? label.join(' ') : String(label ?? '');
            },
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: { display: true, color: '#E2E8F0' },
          ticks: { color: '#334155' },
          title: {
            display: true,
            text: 'Nivel de Fricción (Escala Relativa)',
            color: '#334155',
          },
        },
        y: {
          grid: { display: false },
          ticks: { font: { size: 12 }, color: '#334155' },
        },
      },
    }),
    [],
  );

  return (
    <div className="frictions-chart">
      <div className="frictions-chart__graph">
        <h4 className="frictions-chart__title">Frecuencia Relativa de Fricciones Mencionadas</h4>
        <div className="frictions-chart__canvas-wrap">
          <Bar data={chartData} options={options} />
        </div>
        <p className="frictions-chart__hint">Interactivo: Clic en barras para ver detalles 👉</p>
      </div>

      <aside className="frictions-chart__panel" aria-live="polite">
        {selected === null ? (
          <div className="frictions-chart__placeholder">
            <span className="frictions-chart__placeholder-icon" aria-hidden>
              👈
            </span>
            <p>
              Selecciona un elemento en la gráfica para ver el análisis detallado y los síntomas
              reportados por el equipo.
            </p>
          </div>
        ) : (
          <div className="frictions-chart__detail frictions-chart__detail--fade">
            <div className="frictions-chart__detail-head">
              <span className="frictions-chart__detail-icon" aria-hidden>
                {selected.icon}
              </span>
              <div>
                <h4
                  className="frictions-chart__detail-label"
                  style={{ color: selected.color }}
                >
                  {selected.label}
                </h4>
                <p className="frictions-chart__detail-subtitle">{selected.title}</p>
              </div>
            </div>
            <h5 className="frictions-chart__symptoms-title">Síntomas reportados:</h5>
            <ul className="frictions-chart__symptoms">
              {selected.symptoms.map((symptom) => (
                <li key={symptom}>
                  <span className="frictions-chart__symptom-bullet" style={{ color: selected.color }}>
                    👉
                  </span>
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
};

export default FrictionsChart;

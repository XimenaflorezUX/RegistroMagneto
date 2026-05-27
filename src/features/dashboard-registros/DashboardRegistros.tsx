import { useState } from 'react';
import {
  ACTION_HORIZONS,
  FRICTION_DATA,
  KPI_CARDS,
  NAV_ITEMS,
  RESEARCH_CARDS,
} from './data/dashboardRegistros.data';
import FrictionsChart from './components/FrictionsChart/FrictionsChart';
import { useScrollSpy } from './hooks/useScrollSpy';
import type { DashboardSectionId, KpiCard } from './types/dashboardRegistros.types';
import './DashboardRegistros.scss';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

function kpiModifier(accent: KpiCard['accent']): string {
  return `dashboard-registros__kpi--${accent}`;
}

const DashboardRegistros = () => {
  const activeSection = useScrollSpy(SECTION_IDS);
  const [activeHorizonId, setActiveHorizonId] = useState(ACTION_HORIZONS[0].id);
  const activeHorizon = ACTION_HORIZONS.find((h) => h.id === activeHorizonId) ?? ACTION_HORIZONS[0];

  const handleNavClick = (id: DashboardSectionId) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="dashboard-registros">
      <nav className="dashboard-registros__nav" aria-label="Secciones del informe">
        <div className="dashboard-registros__nav-brand">
          <h1 className="dashboard-registros__nav-title">
            <img
              className="dashboard-registros__nav-logo"
              src={`${import.meta.env.BASE_URL}assets/magneto-empleos-logo.png`}
              alt="Magneto empleos"
              width={163}
              height={50}
              decoding="async"
            />
            <span className="dashboard-registros__nav-subtitle">Insights</span>
          </h1>
        </div>
        <div className="dashboard-registros__nav-links">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`dashboard-registros__nav-link${
                activeSection === item.id ? ' dashboard-registros__nav-link--active' : ''
              }`}
              onClick={() => handleNavClick(item.id)}
            >
              <span aria-hidden>{item.icon}</span> {item.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="dashboard-registros__main">
        <header className="dashboard-registros__header">
          <h2 className="dashboard-registros__page-title">Duplicar Conversión a Registros</h2>
          <p className="dashboard-registros__page-intro">
            Dashboard interactivo basado en el análisis de 100 respuestas del equipo interno para
            identificar fricciones y priorizar soluciones en el flujo de registro de candidatos.
          </p>
        </header>

        <section id="resumen" className="dashboard-registros__section">
          <div className="dashboard-registros__section-head">
            <h3 className="dashboard-registros__section-title dashboard-registros__section-title--cyan">
              Resumen de Participación
            </h3>
            <p>
              Visión general del nivel de involucramiento del equipo interno en el levantamiento de
              información. Una alta participación valida la contundencia de los hallazgos.
            </p>
          </div>
          <div className="dashboard-registros__kpi-grid">
            {KPI_CARDS.map((kpi) => (
              <article
                key={kpi.label}
                className={`dashboard-registros__kpi ${kpiModifier(kpi.accent)}`}
              >
                <div className="dashboard-registros__kpi-label">{kpi.label}</div>
                <div className="dashboard-registros__kpi-value">{kpi.value}</div>
                {kpi.hint !== undefined && (
                  <div className="dashboard-registros__kpi-hint">{kpi.hint}</div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="fricciones" className="dashboard-registros__section">
          <div className="dashboard-registros__section-head">
            <h3 className="dashboard-registros__section-title dashboard-registros__section-title--navy">
              Análisis de Fricciones
            </h3>
            <p>
              La codificación cualitativa revela que el abandono se concentra en la percepción de
              esfuerzo excesivo. <strong>Haz clic en las barras de la gráfica</strong> para explorar
              los detalles cualitativos y los síntomas de cada problema principal.
            </p>
          </div>
          <FrictionsChart items={FRICTION_DATA} />
        </section>

        <section id="plan" className="dashboard-registros__section">
          <div className="dashboard-registros__section-head">
            <h3 className="dashboard-registros__section-title dashboard-registros__section-title--blue">
              Horizontes de Acción
            </h3>
            <p>
              Basado en el impacto cruzado con el esfuerzo de implementación, las soluciones se
              estructuran en tres horizontes. Explora cada pestaña para conocer las prioridades
              estratégicas.
            </p>
          </div>

          <div className="dashboard-registros__tabs">
            <div className="dashboard-registros__tab-list" role="tablist">
              {ACTION_HORIZONS.map((horizon) => (
                <button
                  key={horizon.id}
                  type="button"
                  role="tab"
                  aria-selected={activeHorizonId === horizon.id}
                  className={`dashboard-registros__tab${
                    activeHorizonId === horizon.id ? ' dashboard-registros__tab--active' : ''
                  }`}
                  onClick={() => setActiveHorizonId(horizon.id)}
                >
                  <span className="dashboard-registros__tab-icon" aria-hidden>
                    {horizon.tabIcon}
                  </span>
                  <span className="dashboard-registros__tab-label">{horizon.tabLabel}</span>
                </button>
              ))}
            </div>

            <div className="dashboard-registros__tab-panel" role="tabpanel">
              <div className="dashboard-registros__badges">
                <span
                  className={`dashboard-registros__badge dashboard-registros__badge--priority-${activeHorizon.priorityVariant}`}
                >
                  {activeHorizon.priorityLabel}
                </span>
                <span
                  className={`dashboard-registros__badge dashboard-registros__badge--effort-${activeHorizon.effortVariant}`}
                >
                  {activeHorizon.effortLabel}
                </span>
              </div>
              <h4 className="dashboard-registros__horizon-title">{activeHorizon.title}</h4>
              <p className="dashboard-registros__horizon-intro">{activeHorizon.intro}</p>
              <div className="dashboard-registros__action-grid">
                {activeHorizon.cards.map((card) => (
                  <article
                    key={card.title}
                    className={`dashboard-registros__action-card dashboard-registros__action-card--${card.variant}`}
                  >
                    <h5>{card.title}</h5>
                    <p>{card.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="investigacion" className="dashboard-registros__section dashboard-registros__section--last">
          <div className="dashboard-registros__section-head">
            <h3 className="dashboard-registros__section-title dashboard-registros__section-title--yellow">
              Necesidades de Investigación (Transversal)
            </h3>
            <p>
              Para ejecutar los Horizontes 2 y 3 sin basarnos en intuiciones, es imperativo
              recolectar datos duros a nivel compañía. Estas métricas son habilitadoras para el
              rediseño. Para ello se solicitará la colaboración de distintas áreas:{' '}
              <strong>analítica y datos</strong>, <strong>IA</strong> y <strong>growth</strong>.
            </p>
          </div>
          <div className="dashboard-registros__research-grid">
            {RESEARCH_CARDS.map((card) => (
              <article
                key={card.title}
                className="dashboard-registros__research-card"
              >
                <span className="dashboard-registros__research-bg-icon" aria-hidden>
                  {card.icon}
                </span>
                <h4 className="dashboard-registros__research-title">{card.title}</h4>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardRegistros;

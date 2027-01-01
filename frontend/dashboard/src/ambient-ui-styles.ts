import { css } from "lit";

export const ambientUiStyles = css`
  .insights {
    display: flex;
    flex-wrap: nowrap;
    align-items: stretch;
    justify-content: flex-start;
    gap: 1rem;
    margin-top: auto;
    margin-bottom: 0.45rem;
  }
  .insights:not(.split) > .card {
    width: fit-content;
    min-width: 340px;
    max-width: min(52%, 680px);
  }
  .insights.split {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  }
  .ico {
    width: 1em;
    height: 1em;
    flex-shrink: 0;
    vertical-align: -0.14em;
    display: inline-block;
  }
  .ico-inline {
    display: inline-flex;
    align-items: center;
    gap: 0.36rem;
  }
  .w-main {
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.42rem;
  }
  .w-main .ico {
    width: 0.88em;
    height: 0.88em;
    color: rgba(254, 240, 138, 0.94);
    filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.45));
  }
  .w-main .ico-cloud,
  .w-main .ico-cloud-sun,
  .w-main .ico-fog,
  .w-main .ico-wind { color: rgba(226, 232, 240, 0.94); }
  .w-main .ico-rain,
  .w-main .ico-pouring,
  .w-main .ico-snow { color: rgba(125, 211, 252, 0.95); }
  .w-main .ico-thunder { color: rgba(253, 224, 71, 0.95); }
  .w-main .ico-moon { color: rgba(199, 210, 254, 0.95); }
  .w-sub {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.3rem;
    flex-wrap: wrap;
  }
  .w-rain {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
  }
  .w-rain .ico {
    width: 0.95em;
    height: 0.95em;
    color: rgba(125, 211, 252, 0.92);
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 0.32rem;
  }
  .chip.warn .ico {
    width: 0.98em;
    height: 0.98em;
    color: #fecaca;
  }
  .cat-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.4rem;
    font-size: 0.78rem;
    letter-spacing: 0.08em;
    font-weight: 800;
    text-transform: uppercase;
  }
  .cat-row .ico {
    width: 1.05em;
    height: 1.05em;
  }
  .meta-tag {
    display: inline-flex;
    align-items: center;
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    padding: 0.14rem 0.48rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.10);
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: rgba(248, 250, 252, 0.92);
  }
  .meta-tag.lvl-high {
    background: rgba(239, 68, 68, 0.26);
    border-color: rgba(248, 113, 113, 0.55);
    color: #fee2e2;
  }
  .kpi {
    display: inline-flex;
    align-items: center;
    gap: 0.42rem;
    font-variant-numeric: tabular-nums;
  }
  .kpi .ico {
    width: 1.02em;
    height: 1.02em;
    opacity: 0.94;
  }
  .kpi-energy .ico { color: #34d399; }
  .kpi-light .ico { color: #fbbf24; }
  .kpi-transit .ico { color: #38bdf8; }
  .kpi-media .ico { color: #a78bfa; }
  .kpi-check .ico { color: #34d399; }
  .kpi-bot .ico { color: #60a5fa; }
  .kpi-sep { opacity: 0.5; margin: 0 0.06rem; }
  .kpi-delay {
    font-size: 0.78em;
    font-weight: 700;
    padding: 0.08rem 0.36rem;
    border-radius: 6px;
    background: rgba(245, 158, 11, 0.22);
    border: 1px solid rgba(251, 191, 36, 0.45);
    color: #fde68a;
  }
  .kpi-delay.cancelled {
    background: rgba(239, 68, 68, 0.25);
    border-color: rgba(248, 113, 113, 0.55);
    color: #fecaca;
  }
  .media-src .ico {
    width: 1em;
    height: 1em;
  }
  .pill .ico {
    width: 1em;
    height: 1em;
  }
  @media (max-width: 900px) {
    .insights,
    .insights.split {
      display: grid;
      grid-template-columns: 1fr;
    }
    .insights:not(.split) > .card {
      width: auto;
      min-width: 0;
      max-width: 100%;
    }
  }
`;

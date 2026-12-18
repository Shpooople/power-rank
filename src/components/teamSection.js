/* General styles */
@font-face {
  font-family: 'Roboto';
  src: url('/public/fonts/Roboto-Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
}

@font-face {
  font-family: 'Roboto';
  src: url('/public/fonts/Roboto-Bold.ttf') format('truetype');
  font-weight: 700;
  font-style: bold;
}

@font-face {
  font-family: 'Roboto Condensed';
  src: url('/public/fonts/RobotoCondensed-VariableFont_wght.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
}

@font-face {
  font-family: 'Roboto Condensed';
  src: url('/public/fonts/RobotoCondensed-Italic-VariableFont_wght.ttf') format('truetype');
  font-weight: 700;
  font-style: bold;
}

.team-section {
  padding: 24px;
  background-color: var(--color-surface);
  max-width: 1000px;
  border-radius: 12px;
  border: 1px solid var(--color-border);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  color: var(--color-text);
  box-sizing: border-box;
  margin: 0 auto;
  margin-top: 20px;
  overflow: hidden;
  position: relative;
}

/* --- Rang-Badge --- */
/* --- NEU: Badges --- */
.team-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 10px 0;
}

.badge-icon {
  position: relative;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  background-color: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: 50%;
  color: var(--color-accent);
}

/* NEU: Superfan (5+ Spieler von einem NFL-Team) - goldener Rand statt des
   normalen Rahmens, hebt sich sichtbar vom regulären Homer-Badge ab */
.badge-icon-superfan {
  border: 2px solid #FFD700;
  box-shadow: 0 0 8px rgba(255, 215, 0, 0.5);
}

.badge-icon-image {
  width: 70%;
  height: 70%;
  object-fit: contain;
  border-radius: 50%;
}

.badge-tooltip {
  display: none;
  position: absolute;
  top: 110%;
  right: 0;
  z-index: 20;
  width: 200px;
  background-color: var(--color-surface-alt);
  border: 1px solid var(--color-accent);
  border-radius: 6px;
  padding: 8px 10px;
  font-size: 12px;
  line-height: 1.4;
  color: var(--color-text);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
  text-align: left;
  cursor: default;
}

.badge-tooltip strong {
  color: var(--color-accent);
}

.badge-icon:hover .badge-tooltip,
.badge-icon:focus .badge-tooltip,
.badge-tooltip-open {
  display: block;
}

/* Auf Mobile: Tooltip als fixe Leiste am unteren Rand, damit es nie über
   den Bildschirmrand hinausragt, egal an welcher Position das Icon sitzt */
@media (max-width: 768px) {
  .badge-tooltip {
    position: fixed;
    top: auto;
    left: 16px;
    right: 16px;
    bottom: 16px;
    width: auto;
  }
}

@media (min-width: 768px) {
  .team-badges {
    position: absolute;
    top: 20px;
    right: 20px;
    margin: 0;
    max-width: 55%;
    justify-content: flex-end;
  }

  /* NEU: extra Abstand nach oben, damit die Trend-Zeile nicht mit einem
     mehrzeiligen Badge-Block kollidiert (Badges sind position:absolute und
     "drücken" den Fließtext sonst nicht nach unten) */
  .trend-line {
    margin-top: 48px;
  }

  .badge-icon {
    width: 60px;
    height: 60px;
    font-size: 34px;
  }
}

.team-header-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 4px;
}

.rank-badge {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(145deg, var(--color-accent), var(--color-accent-dark));
  color: #12202E;
  font-family: 'Roboto Condensed', sans-serif;
  font-weight: bold;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 10px rgba(212, 166, 87, 0.35);
}

.team-title {
  font-size: 22px;
  color: var(--color-text);
  font-family: 'Roboto Condensed', Roboto, sans-serif;
}

.team-record {
  font-size: 16px;
  font-weight: normal;
  color: var(--color-text-muted);
}

.rank-movement {
  font-size: 13px;
  color: var(--color-text-muted);
  margin: 2px 0 8px 0;
}

.faab-line {
  font-size: 13px;
  color: var(--color-text-muted);
  margin: 2px 0 8px 0;
}

.faab-line strong {
  color: var(--color-accent);
}

/* NEU: Draft-Score-Banner - ersetzt optisch die Power-Rank-Bewegung im
   Draft-Score-Fenster (nach dem Draft, vor Woche 1) */
.draft-score-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 10px 0;
  padding: 12px 16px;
  background: linear-gradient(135deg, rgba(212, 166, 87, 0.2), rgba(212, 166, 87, 0.05));
  border: 1px solid var(--color-accent);
  border-radius: 10px;
}

.draft-score-emoji {
  font-size: 28px;
}

.draft-score-banner > div {
  display: flex;
  flex-direction: column;
}

.draft-score-label {
  font-size: 11px;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.draft-score-value {
  font-size: 22px;
  font-weight: bold;
  color: #FFFFFF;
}

.rank-up {
  color: var(--color-win);
  font-weight: bold;
}

.rank-down {
  color: var(--color-loss);
  font-weight: bold;
}

.rank-same {
  color: var(--color-tie);
  font-weight: bold;
}

.team-section p {
  color: var(--color-text-muted);
}

/* Text volle Breite oben, Charts nebeneinander darunter, Roster darunter */
.team-overview {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  box-sizing: border-box;
}

.team-text {
  width: 100%;
  box-sizing: border-box;
  color: var(--color-text);
  padding-right: 4px;
}

.charts-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  box-sizing: border-box;
}

.strength-column {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

/* NEU: verhindert, dass ein Scroll-Swipe auf einem Chart als Drag/Zoom-Geste
   abgefangen wird - der Browser übernimmt vertikales Scrollen direkt */
.chart-touch-wrapper {
  touch-action: pan-y;
  width: 100%;
  height: 350px;
}

/* NEU: 2x2-Kennzahlen (Points scored, Points against, Max points for, Start/Sit accuracy) */
.team-stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-auto-rows: 1fr;
  gap: 12px;
  width: 100%;
  height: 350px;
}

.team-stat-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 8px;
  background-color: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  box-sizing: border-box;
}

.team-stat-label {
  font-size: 0.85rem;
  font-weight: normal;
  color: var(--color-text-muted);
}

.team-stat-value {
  margin: 4px 0 2px;
  font-size: 2rem;
  font-weight: bold;
  line-height: 1.1;
  color: var(--color-text);
}

.team-stat-rank {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.trend-up {
  color: var(--color-win);
  font-size: 1.2rem;
  font-weight: bold;
}

.trend-down {
  color: var(--color-loss);
  font-size: 1.2rem;
  font-weight: bold;
}

.trend-no-trend {
  color: var(--color-tie);
  font-size: 1.2rem;
}

/* --- Gegner-Info --- */
.matchup-info {
  margin: 10px 0;
  font-family: Roboto, sans-serif;
  font-size: 14px;
  color: var(--color-text-muted);
}

.matchup-info p {
  margin: 4px 0;
}

.win-prob {
  font-weight: bold;
  color: var(--color-accent);
}

.outcome-win {
  color: var(--color-win);
  font-weight: bold;
}

.outcome-loss {
  color: var(--color-loss);
  font-weight: bold;
}

.outcome-tie {
  color: var(--color-tie);
  font-weight: bold;
}

/* --- NEU: Prediction-Quiz-Score (Biggest Football Brain Contest) --- */
.quiz-score-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 10px;
  margin: 10px 0;
  padding: 8px 12px;
  background-color: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-family: 'Roboto Condensed', Roboto, sans-serif;
  font-size: 13px;
  color: var(--color-text-muted);
}

.quiz-score-line strong {
  color: var(--color-accent);
}

/* --- NEU: Ausklappbare Boxen (Roster, Performer der Woche) --- */
.collapsible {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background-color: var(--color-surface-alt);
  padding: 10px 14px;
}

.collapsible summary {
  cursor: pointer;
  font-family: 'Roboto Condensed', Roboto, sans-serif;
  font-weight: bold;
  font-size: 14px;
  color: var(--color-accent);
  list-style: none;
  display: flex;
  align-items: center;
  user-select: none;
}

.collapsible summary::-webkit-details-marker {
  display: none;
}

.collapsible summary::before {
  content: '▸';
  display: inline-block;
  margin-right: 8px;
  transition: transform 0.15s ease;
}

.collapsible[open] summary::before {
  transform: rotate(90deg);
}

.collapsible-content {
  margin-top: 12px;
}

/* --- NEU: Roster als Spielerliste mit Bild + Stats (statt Tabelle) --- */
.team-roster {
  margin-top: 10px;
  width: 100%;
  box-sizing: border-box;
}

.roster-position-group {
  margin-bottom: 14px;
}

.roster-position-label {
  font-family: 'Roboto Condensed', Roboto, sans-serif;
  font-size: 13px;
  font-weight: bold;
  letter-spacing: 0.05em;
  color: var(--color-accent);
  margin: 0 0 6px 0;
  text-transform: uppercase;
}

.roster-player-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 0;
}

/* NEU: Bank-Spieler (nicht in der aktuellen Startaufstellung) leicht
   gedimmt darstellen, mit kleinem "Bank"-Label neben dem Namen */
.roster-player-row.bench-player {
  opacity: 0.55;
}

.bench-tag {
  display: inline-block;
  margin-left: 6px;
  padding: 1px 6px;
  font-size: 10px;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--color-text-muted);
  background-color: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: 4px;
  vertical-align: middle;
}

.roster-player-image {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  background-color: var(--color-border);
  flex-shrink: 0;
}

.roster-player-details {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.roster-player-name {
  font-size: 13px;
  font-weight: bold;
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* NEU: "My Guy" - Spieler, die schon mind. 3x bei diesem Team im Roster
   standen, werden golden hervorgehoben */
.roster-player-name.my-guy {
  color: #FFD700;
  text-shadow: 0 0 6px rgba(255, 215, 0, 0.35);
}

.roster-player-stats {
  font-size: 11px;
  color: var(--color-text-muted);
  font-family: 'Roboto Condensed', sans-serif;
}

.roster-def-text {
  font-size: 13px;
  color: var(--color-text);
  margin: 0;
}

/* --- NEU: Legacy Stats --- */
.team-legacy {
  margin-top: 14px;
}

.legacy-line {
  font-size: 13px;
  color: var(--color-text);
  margin: 10px 0;
}

.legacy-line strong {
  color: var(--color-accent);
}

/* NEU: primäre Werte (die eigentliche Info) weiß+fett hervorheben, damit
   man sie schneller erfassen kann als den Rest der Zeile */
.legacy-value {
  color: #FFFFFF;
  font-weight: bold;
}

/* NEU: kleiner farbiger Rang-Chip */
.rank-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-left: 6px;
  padding: 1px 7px;
  font-size: 10px;
  font-weight: bold;
  color: #12202E;
  border-radius: 10px;
  vertical-align: middle;
}

/* NEU: Angstgegner/Opfer-Karten */
.legacy-rivals {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 4px 0 14px 0;
}

.legacy-rival-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 10px;
  flex: 1 1 180px;
}

.legacy-rival-nemesis {
  background: linear-gradient(135deg, rgba(185, 58, 52, 0.18), rgba(185, 58, 52, 0.05));
  border: 1px solid rgba(185, 58, 52, 0.4);
}

.legacy-rival-victim {
  background: linear-gradient(135deg, rgba(107, 217, 107, 0.18), rgba(107, 217, 107, 0.05));
  border: 1px solid rgba(107, 217, 107, 0.4);
}

.legacy-rival-emoji {
  font-size: 26px;
}

.legacy-rival-card > div {
  display: flex;
  flex-direction: column;
}

.legacy-rival-label {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
}

.legacy-rival-name {
  font-size: 14px;
  font-weight: bold;
  color: var(--color-text);
}

.legacy-rival-record {
  font-size: 11px;
  color: var(--color-text-muted);
}

/* NEU: Platzierungs-Pokal-Reihe */
.placement-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
}

.placement-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4px 8px;
  background-color: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  min-width: 40px;
}

.placement-medal {
  font-size: 16px;
}

.placement-season {
  font-size: 10px;
  color: var(--color-text-muted);
}

/* NEU: Zwischenüberschriften in den Legacy Stats */
.legacy-section-title {
  font-family: 'Roboto Condensed', Roboto, sans-serif;
  font-size: 13px;
  font-weight: bold;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #FFFFFF;
  margin: 40px 0 14px 0;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--color-border);
}

.legacy-section-title:first-child {
  margin-top: 0;
}

/* NEU: Pro-Saison-Aufschlüsselung als kleine Chip-Reihe */
.season-breakdown-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.season-breakdown-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 3px 7px;
  background-color: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  min-width: 34px;
}

.season-breakdown-season {
  font-size: 9px;
  color: var(--color-text-muted);
}

.season-breakdown-value {
  font-size: 11px;
  font-weight: bold;
  color: var(--color-text);
}

.legacy-rank {
  color: var(--color-text-muted);
  font-size: 12px;
}

.legacy-most-owned {
  font-size: 13px;
  color: var(--color-text);
  margin-top: 16px;
}

.legacy-most-owned strong {
  color: var(--color-accent);
}

/* NEU: Filter-Buttons für die Topscorer-Liste */
.scorer-filter-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
}

.scorer-filter-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.scorer-filter-btn {
  font-family: 'Roboto Condensed', Roboto, sans-serif;
  font-size: 10px;
  font-weight: bold;
  padding: 3px 8px;
  background-color: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.scorer-filter-btn:hover {
  border-color: var(--color-accent);
  color: var(--color-text);
}

.scorer-filter-btn.active {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: #12202E;
}

.scorer-filter-empty {
  font-size: 11px;
  color: var(--color-text-muted);
  font-style: italic;
}

/* NEU: 2-Spalten-Grid statt flex-wrap - läuft in der schmalen Sidebar immer
   exakt 2 pro Reihe (5 Reihen für 10 Karten), unabhängig von verfügbarer
   Breite (flex-wrap hatte hier je nach Kontext unterschiedlich viele pro
   Reihe reingepackt). */
.legacy-most-owned-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-top: 10px;
}

.legacy-owned-player {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.legacy-owned-player-image {
  border-radius: 50%;
  object-fit: cover;
  background-color: var(--color-border);
  border: 2px solid var(--color-border);
  max-width: 100%;
  max-height: 64px;
}

/* NEU: goldener Ring für Spieler, mit denen das Team eine Meisterschaft
   gewonnen hat */
.legacy-owned-player-image.champion-ring {
  border: 3px solid #FFD700;
  box-shadow: 0 0 8px rgba(255, 215, 0, 0.6);
}

.legacy-owned-player-name {
  font-size: 10px;
  font-weight: bold;
  color: var(--color-text);
  text-align: center;
  line-height: 1.2;
}

.legacy-owned-player-weeks {
  font-size: 9px;
  color: var(--color-text-muted);
}

/* NEU: Gesamtlayout der Legacy Stats - auf Desktop zweispaltig (Hauptspalte
   links mit Win%/Platzierungen/Scoring/Activity, Sidebar rechts mit
   Angstgegner/Opfer + Lieblingsspieler darunter). Auf Mobile einfach
   übereinander gestapelt (Sidebar-Inhalt zuerst, dann die Hauptspalte). */
.legacy-content-grid {
  display: block;
}

.legacy-sidebar-col {
  margin-bottom: 16px;
}

@media (min-width: 768px) {
  .legacy-content-grid {
    display: grid;
    grid-template-columns: 1fr 260px;
    gap: 28px;
    align-items: start;
  }

  .legacy-sidebar-col {
    margin-bottom: 0;
    order: 2;
  }

  .legacy-main-col {
    order: 1;
  }
}

/* --- Top/Flop-Performer & Benchwarmer (größere Bilder als im Roster) --- */
.performers-section {
  margin-top: 20px;
}

.performer-group {
  margin-bottom: 15px;
}

.performer-group h3 {
  font-family: 'Roboto Condensed', Roboto, sans-serif;
  font-size: 15px;
  color: var(--color-accent);
  margin-bottom: 8px;
}

.performer-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.performer-card {
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 8px 14px;
  min-width: 170px;
}

.performer-image {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  background-color: var(--color-border);
  flex-shrink: 0;
}

.performer-details {
  display: flex;
  flex-direction: column;
  font-family: 'Roboto Condensed', sans-serif;
}

.performer-name {
  font-size: 14px;
  font-weight: bold;
  color: var(--color-text);
}

.performer-meta {
  font-size: 12px;
  color: var(--color-text-muted);
}

.performer-stats {
  font-size: 11px;
  color: var(--color-text-muted);
  font-family: 'Roboto Condensed', sans-serif;
  margin-top: 2px;
}

/* For larger screens: Charts nebeneinander, Roster als horizontales Grid */
@media (min-width: 768px) {
  /* Desktop: 2 Spalten - links Teamstärke + Radar, rechts Saisonverlauf +
     2x2-Kennzahlen (neben dem Radar). Mobile bleibt eine Spalte in der
     DOM-Reihenfolge: Teamstärke, Radar, Kennzahlen, Saisonverlauf. */
  .charts-container {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    gap: 24px;
  }

  .strength-column {
    display: contents;
  }

  .chart-strength { grid-column: 1; grid-row: 1; }
  .chart-radar { grid-column: 1; grid-row: 2; }
  .chart-line { grid-column: 2; grid-row: 1; }
  .team-stats-grid { grid-column: 2; grid-row: 2; }

  .team-roster .collapsible-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 8px 28px;
  }
}

/* Adjust for small screens */
@media (max-width: 768px) {
  .team-overview {
    display: block;
    box-sizing: border-box;
    width: 100%;
  }

  .team-text {
    font-size: 0.9rem;
  }

  p {
    font-size: 1rem;
    word-wrap: break-word;
    line-height: 1.5;
  }

  .charts-container {
    width: 100%;
  }

  .performer-cards {
    flex-direction: column;
  }

  .performer-card {
    width: 100%;
    box-sizing: border-box;
  }
}

/* Ensure chart scaling and prevent overflow */
.charts-container > * {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  margin: 0 auto;
}

/* NEU: Legacy-Positionsstärke - Balkendiagramm in voller Breite am Ende der Legacy-Stats */
.legacy-position-chart {
  width: 100%;
  margin-top: 16px;
  box-sizing: border-box;
}

.legacy-position-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.legacy-position-select {
  padding: 4px 10px;
  font-size: 0.9rem;
  color: var(--color-text);
  background-color: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  cursor: pointer;
}

.legacy-position-plot {
  width: 100%;
  height: 320px;
  touch-action: pan-y;
}

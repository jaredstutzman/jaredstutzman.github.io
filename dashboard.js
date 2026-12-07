'use strict';

// Replace this object (or load the same shape from an API) when real data is ready.
const sample = {
  metrics: [
    { label: 'Project views', value: 1284 },
    { label: 'Game launches', value: 326 },
    { label: 'Repo clicks', value: 91 }
  ],
  weeklyVisits: [84, 112, 97, 155, 133, 184].map((value, i) => ({ label: 'W' + (i + 1), value }))
};
const format = new Intl.NumberFormat('en');
const el = (tag, className, label) => {
  const node = document.createElement(tag);
  node.className = className;
  if (label !== undefined) node.textContent = label;
  return node;
};
for (const { label, value } of sample.metrics) {
  const tile = el('div', 'metric');
  tile.append(el('span', 'muted', label), el('strong', '', format.format(value)));
  document.querySelector('#metrics').append(tile);
}
const peak = Math.max(1, ...sample.weeklyVisits.map(({value}) => value));
for (const { label, value } of sample.weeklyVisits) {
  const column = el('div', 'column');
  const bar = el('div', 'bar');
  bar.style.setProperty('--height', (value / peak * 100) + '%');
  bar.setAttribute('aria-hidden', 'true');
  const track = el('div', 'track');
  track.append(bar);
  column.append(el('span', 'chart-value', format.format(value)), track, el('span', 'muted', label));
  document.querySelector('#chart').append(column);
}

import { useState } from 'react';
import { NEEDED_IN_SHIFT, REQUIRED_HOURS, format, staffFor } from './data';

const R = 94;
const C = 2 * Math.PI * R;

export default function Calculator() {
  const [inShift, setInShift] = useState(NEEDED_IN_SHIFT);
  const load = REQUIRED_HOURS / inShift;
  const status = inShift < NEEDED_IN_SHIFT ? 'deficit' : inShift === NEEDED_IN_SHIFT ? 'balance' : 'reserve';
  const statusText = { deficit: 'Дефицит', balance: 'Баланс', reserve: 'Резерв' }[status];
  const staff = staffFor(inShift);

  return (
    <section className="card" aria-labelledby="calc-title">
      <h2 id="calc-title">Расчёт своей команды</h2>
      <p className="muted">Поток августа: 48 ч полезной работы в день, 7 ч на смену</p>
      <div className={`gauge ${status}`}>
        <svg viewBox="0 0 220 220" aria-hidden="true">
          <circle cx="110" cy="110" r={R} className="track" />
          <circle cx="110" cy="110" r={R} className="value" strokeDasharray={`${Math.min(load / 12, 1) * C} ${C}`} transform="rotate(-90 110 110)" />
        </svg>
        <div className="gauge-text" aria-live="polite">
          <strong>{format(load)}</strong>
          <span>часов на человека</span>
          <em>{statusText}</em>
        </div>
      </div>
      <label className="row" htmlFor="managers">
        <span>Менеджеров в смене</span>
        <b>{inShift}</b>
      </label>
      <input id="managers" type="range" min={4} max={12} value={inShift} onChange={(e) => setInShift(Number(e.target.value))} />
      <div className="tiles">
        <div><strong>{inShift}</strong><span>в смене</span></div>
        <div><strong>{staff.base}</strong><span>штат 5/2</span></div>
        <div className="dark"><strong>{staff.withReserve}</strong><span>с резервом</span></div>
      </div>
      <p className="note">
        Минимум: 48 / 7 = 6,9, то есть 7 человек в смене, 10 в штате, 12 с резервом. Резерв 20% — наше допущение.
        В ТЗ также указано «6 смен в неделю»: тогда базовый штат был бы 9.
      </p>
    </section>
  );
}

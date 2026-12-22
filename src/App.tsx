import { useEffect, useRef, useState } from 'react';
import Calculator from './Calculator';
import { CONTRACTOR, FUNNELS, FUNNEL_STEPS, MONTHS, format, type FunnelKey } from './data';
import { Segment } from './ui';

export default function App() {
  const [month, setMonth] = useState(2);
  const [funnel, setFunnel] = useState<FunnelKey>('warm');
  const [open, setOpen] = useState(false);
  const recRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    recRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    recRef.current?.focus({ preventScroll: true });
  }, [open]);

  const current = MONTHS[month];
  const growth = (value: number, base: number) =>
    month === 0 ? 'база сравнения' : `+${Math.round((value / base - 1) * 100)}% к июню`;

  return (
    <main className="page">
      <header>
        <div>
          <span className="muted">NovaSkill · июнь–август 2026</span>
          <h1>Свой отдел продаж или аутсорс?</h1>
        </div>
        <Segment label="Период" value={month} onChange={setMonth} options={MONTHS.map((m, i) => ({ value: i, label: m.name }))} />
      </header>

      <div className="split hero">
        <section className="decision">
          <div>
            <span>Решение</span>
            <h2>Да, переходить. Поэтапно.</h2>
            <p>Людей у подрядчика в смене 9,2 при расчётных 7. Главная проблема — скорость ответа.</p>
          </div>
          <div className="glass">
            <div className="row"><span>Медиана первого касания</span><b>8 ч 40 мин</b></div>
            <div className="row"><span>Ответ за 15 минут</span><b>6%</b></div>
            <div className="row"><span>Контакты с 18:30 до 22:30</span><b>64%</b></div>
            <button type="button" aria-expanded={open} aria-controls="recommendation" onClick={() => setOpen((v) => !v)}>
              {open ? 'Скрыть рекомендацию' : 'Показать рекомендацию'}
            </button>
          </div>
        </section>

        <div className="stack">
          <div className="kpis" aria-live="polite">
            <div className="card"><span>Тёплые контакты в день</span><strong>{current.warm}</strong><small>{growth(current.warm, MONTHS[0].warm)}</small></div>
            <div className="card"><span>Горячие заявки в день</span><strong>{current.hot}</strong><small>{growth(current.hot, MONTHS[0].hot)}</small></div>
            <div className="card"><span>Контактов на 1 горячую</span><strong>{format(current.warm / current.hot)}</strong><small>{current.name.toLowerCase()}</small></div>
          </div>
          <section className="card grow">
            <h2>Поток тёплых контактов растёт</h2>
            <div className="bars">
              {MONTHS.map((m, i) => (
                <button key={m.name} type="button" aria-pressed={i === month} onClick={() => setMonth(i)}>
                  <b>{m.warm}</b>
                  <i style={{ height: m.warm }} />
                  <span>{m.name}</span>
                </button>
              ))}
            </div>
            <p className="note">
              Запуск (обычно 2 дня): в среднем 420 новых контактов, максимум 690, горячих заявок до 86 в день.
              Отдел работает 7 дней в неделю.
            </p>
          </section>
        </div>
      </div>

      <div className="split">
        <section className="card">
          <div className="row wrap">
            <h2>Воронка из 100</h2>
            <Segment label="Воронка" value={funnel} onChange={setFunnel}
              options={(Object.keys(FUNNELS) as FunnelKey[]).map((k) => ({ value: k, label: FUNNELS[k].label }))} />
          </div>
          {FUNNELS[funnel].values.map((v, i) => (
            <div className="step" key={FUNNEL_STEPS[i]}>
              <div className="row"><span>{FUNNEL_STEPS[i]}</span><b>{v}</b></div>
              <div className="line"><i style={{ width: `${v}%` }} /></div>
            </div>
          ))}
          <p className="note">
            За 3 рабочих часа ответ получают 34%. На 65% входящих сначала отвечает только автоматика,
            человек подключается позже или не подключается.
          </p>
        </section>

        <section className="card">
          <h2>Загрузка команды подрядчика</h2>
          <dl>
            {CONTRACTOR.map(([name, value]) => (
              <div className="row" key={name}><dt>{name}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <p className="note">
            9,2 × 6,2 ≈ 57 ч активности в день против 48 ч нужной полезной работы. Активность не равна полезной
            работе, но нехватку людей эти данные не показывают.
          </p>
        </section>

        <Calculator />
      </div>

      {open && (
        <section className="recommendation" id="recommendation" ref={recRef} tabIndex={-1}>
          <h2>Переходить на свою команду в три шага</h2>
          <p>Поток вырос на 91% за два месяца, большая часть приходит вечером, а первый ответ ждут 8 ч 40 мин.</p>
          <ol>
            <li><b>Вечер и горячие заявки</b>Своя команда берёт 18:30–22:30, подрядчик ведёт остальное.</li>
            <li><b>Сравнить результаты</b>Время первого касания, долю ответов за 15 минут и полные оплаты.</li>
            <li><b>Расширить до 12 человек</b>Если показатели лучше, забрать весь поток. На запуски заранее планировать усиление.</li>
          </ol>
        </section>
      )}
    </main>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Elevation, FloorPlan } from "@/components/drawings";
import {
  categories,
  DEMO_PIN,
  defaultSelection,
  extrasTotal,
  lines,
  models,
  money,
  project,
  type HomeModel,
  type Question,
  type Selection,
} from "@/data/catalog";

type Step = "inicio" | "pin" | "configurar" | "contrato";

const STORAGE_KEY = "lumen-demo";

const STEPS: { id: Step; label: string }[] = [
  { id: "inicio", label: "Modelo" },
  { id: "pin", label: "Acceso" },
  { id: "configurar", label: "Acabados" },
  { id: "contrato", label: "Anexo" },
];

export default function Page() {
  const [step, setStep] = useState<Step>("inicio");
  const [model, setModel] = useState<HomeModel | null>(null);
  const [selection, setSelection] = useState<Selection>(defaultSelection);
  const [buyer, setBuyer] = useState("");

  // Recuerda el avance en este navegador.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as { modelId?: string; selection?: Selection; buyer?: string };
      const m = models.find((x) => x.id === saved.modelId);
      if (m) setModel(m);
      if (saved.selection) setSelection({ ...defaultSelection(), ...saved.selection });
      if (saved.buyer) setBuyer(saved.buyer);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ modelId: model?.id, selection, buyer }));
    } catch {}
  }, [model, selection, buyer]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  function choose(m: HomeModel) {
    setModel(m);
    setStep("pin");
  }

  return (
    <>
      <header className="glass-bar no-print sticky top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <button type="button" onClick={() => setStep("inicio")} className="flex items-baseline gap-2.5 text-left">
            <span className="font-display text-2xl font-semibold tracking-[0.2em] text-ivory">LUMEN</span>
            <span className="text-sm text-silver">Residencial</span>
          </button>
          <Stepper step={step} />
        </div>
      </header>

      <main key={step} className="step-in mx-auto max-w-6xl px-5 pb-24">
        {step === "inicio" && <Inicio onChoose={choose} />}
        {step === "pin" && model && (
          <Pin model={model} buyer={buyer} setBuyer={setBuyer} onBack={() => setStep("inicio")} onOk={() => setStep("configurar")} />
        )}
        {step === "configurar" && model && (
          <Configurar
            model={model}
            selection={selection}
            setSelection={setSelection}
            onBack={() => setStep("inicio")}
            onDone={() => setStep("contrato")}
          />
        )}
        {step === "contrato" && model && (
          <Contrato model={model} selection={selection} buyer={buyer} onBack={() => setStep("configurar")} />
        )}
      </main>
    </>
  );
}

function Stepper({ step }: { step: Step }) {
  const current = STEPS.findIndex((s) => s.id === step);
  return (
    <>
      <p className="text-sm text-silver sm:hidden">
        Paso <span className="text-ivory tabular-nums">{current + 1}</span> de 4 · {STEPS[current].label}
      </p>
      <ol className="hidden items-center text-sm sm:flex" aria-label="Pasos">
        {STEPS.map((s, i) => (
          <li key={s.id} className="flex items-center">
            {i > 0 && <span aria-hidden="true" className={`mx-3 h-px w-8 ${i <= current ? "bg-gold/60" : "bg-line-strong"}`} />}
            <span aria-current={i === current ? "step" : undefined} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`size-2 rounded-full ${
                  i === current ? "bg-gold ring-4 ring-gold/20" : i < current ? "bg-silver" : "border border-silver-dim"
                }`}
              />
              <span className={i === current ? "text-ivory" : i < current ? "text-silver" : "text-silver-dim"}>{s.label}</span>
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

/** Número de sección al estilo de una lámina de planos. */
function Marker({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-sm text-silver">
      <span className="font-display text-xl font-semibold text-gold lining-nums">{n}</span>
      <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
      {children}
    </p>
  );
}

function Inicio({ onChoose }: { onChoose: (m: HomeModel) => void }) {
  const hero = models.find((m) => m.id === "cedro") ?? models[0];
  return (
    <>
      <section className="grid items-end gap-12 pt-14 pb-16 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-5">
          <Marker n="01">
            {project.place} · {project.homes} casas
          </Marker>
          <h1 className="mt-6 text-[clamp(2.75rem,6vw,4.75rem)] leading-[0.98] text-ivory">Personalizá tu casa antes de mudarte.</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-silver">
            Escogé modelo, acabados y equipamiento en unos minutos. Al final te queda el anexo de tu contrato con cada elección y su
            precio, listo para revisar con ventas.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <a href="#modelos" className="btn-gold px-6 py-3.5">
              Ver los tres modelos
            </a>
            <span className="text-sm text-silver-dim">Entregas desde {project.delivery}</span>
          </div>
        </div>

        <figure className="md:col-span-7">
          <Elevation model={hero} animate title={`Fachada principal del ${hero.name}`} className="w-full" />
          <figcaption className="mt-2 grid grid-cols-3 border border-line text-xs text-silver-dim">
            <span className="border-r border-line px-3 py-2">Lámina A-01</span>
            <span className="border-r border-line px-3 py-2">Fachada · {hero.name}</span>
            <span className="px-3 py-2">Escala 1:100</span>
          </figcaption>
        </figure>
      </section>

      <dl className="grid grid-cols-3 border-y border-line">
        <Stat value={String(project.homes)} label="casas en total" />
        <Stat value={String(models.length)} label="modelos" />
        <Stat value={String(categories.length)} label="categorías de acabados" />
      </dl>

      <section id="modelos" className="scroll-mt-24 pt-20">
        <Marker n="02">Modelos</Marker>
        <h2 className="mt-5 max-w-xl text-4xl md:text-5xl">Tres casas, una misma calle.</h2>

        <ol className="mt-12">
          {models.map((m) => (
            <li key={m.id} className="grid gap-8 border-t border-line py-12 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-7">
                <Elevation model={m} title={`Fachada del ${m.name}`} className="w-full" />
                <div className="mt-6 flex items-end gap-5">
                  <FloorPlan model={m} className="w-52 shrink-0 sm:w-64" />
                  <p className="pb-1 text-xs text-silver-dim">Planta baja, sin escala</p>
                </div>
              </div>
              <div className="flex flex-col md:col-span-5 md:pt-6">
                <p className="text-sm text-gold">Modelo {m.code}</p>
                <h3 className="mt-1 text-4xl">{m.name.replace("Modelo ", "")}</h3>
                <p className="mt-3 text-silver">{m.blurb}</p>
                <p className="mt-5 text-sm text-ivory">
                  {m.area} m² · {m.bedrooms} dormitorios · {String(m.bathrooms).replace(".", ",")} baños · {m.levels}{" "}
                  {m.levels === 1 ? "nivel" : "niveles"}
                </p>
                <ul className="mt-5 flex flex-col gap-2 text-sm text-silver">
                  {m.includes.map((x) => (
                    <li key={x} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-gold" />
                      {x}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                  <p>
                    <span className="block text-xs text-silver-dim">Precio base</span>
                    <span className="font-display text-3xl font-semibold text-gold-light lining-nums tabular-nums">{money(m.basePrice)}</span>
                  </p>
                  <button type="button" onClick={() => onChoose(m)} className="btn-line px-5 py-3">
                    Personalizar {m.name.replace("Modelo ", "")}
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col-reverse border-r border-line px-2 py-6 text-center last:border-r-0 sm:px-6">
      <dt className="mt-1 text-xs text-silver sm:text-sm">{label}</dt>
      <dd className="font-display text-4xl font-semibold text-ivory lining-nums md:text-5xl">{value}</dd>
    </div>
  );
}

function Pin({
  model,
  buyer,
  setBuyer,
  onBack,
  onOk,
}: {
  model: HomeModel;
  buyer: string;
  setBuyer: (s: string) => void;
  onBack: () => void;
  onOk: () => void;
}) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!buyer.trim()) return setError("Escribí tu nombre para el contrato.");
    if (pin !== DEMO_PIN) return setError("Ese PIN no es válido. En esta demo el PIN es 2468.");
    setError("");
    onOk();
  }

  return (
    <section className="grid gap-12 py-14 md:grid-cols-12 md:py-20">
      <div className="md:col-span-6">
        <button type="button" onClick={onBack} className="link text-sm">
          ← Cambiar modelo
        </button>
        <h1 className="mt-6 text-5xl">Tu PIN de compra</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-silver">
          Ventas te entrega un PIN de un solo uso cuando reservás el {model.name}. Así solo vos podés elegir los acabados de tu casa.
        </p>
        <p className="mt-4 text-silver">
          En esta demo usá <strong className="font-semibold text-gold-light tabular-nums">{DEMO_PIN}</strong>.
        </p>
        <div className="mt-10 hidden max-w-sm md:block">
          <Elevation model={model} dims={false} className="w-full opacity-80" />
          <p className="mt-2 text-xs text-silver-dim">
            Modelo {model.code} · {model.name.replace("Modelo ", "")} · {model.area} m²
          </p>
        </div>
      </div>

      <form onSubmit={submit} className="surface flex flex-col gap-5 self-start p-6 md:col-span-5 md:col-start-8 md:p-8" noValidate>
        <label className="flex flex-col gap-2 text-sm text-silver">
          Nombre completo, como irá en el contrato
          <input
            value={buyer}
            onChange={(e) => setBuyer(e.target.value)}
            autoComplete="name"
            className="field px-3.5 py-3 text-base outline-none"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-silver">
          PIN de 4 dígitos
          <input
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
            inputMode="numeric"
            autoComplete="one-time-code"
            aria-describedby={error ? "pin-error" : undefined}
            aria-invalid={Boolean(error)}
            className="field px-3.5 py-3 font-mono text-lg tracking-[0.5em] outline-none"
          />
        </label>
        {error && (
          <p id="pin-error" role="alert" className="text-sm text-alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn-gold mt-1 px-5 py-3.5">
          Entrar a mis acabados
        </button>
      </form>
    </section>
  );
}

/** Cifra que sube o baja hasta el nuevo valor en ~0,4 s (sin animación si se pidió menos movimiento). */
function useTween(value: number) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = from.current;
    if (reduce || start === value) {
      from.current = value;
      setShown(value);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.max(0, Math.min(1, (t - t0) / 400));
      const eased = 1 - Math.pow(1 - k, 3);
      const v = Math.round(start + (value - start) * eased);
      from.current = v;
      setShown(v);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return shown;
}

function Configurar({
  model,
  selection,
  setSelection,
  onBack,
  onDone,
}: {
  model: HomeModel;
  selection: Selection;
  setSelection: React.Dispatch<React.SetStateAction<Selection>>;
  onBack: () => void;
  onDone: () => void;
}) {
  const [tab, setTab] = useState(categories[0].id);
  const extras = useMemo(() => extrasTotal(selection), [selection]);
  const paid = useMemo(() => lines(selection).filter((l) => l.price > 0), [selection]);
  const total = useTween(model.basePrice + extras);
  const category = categories.find((c) => c.id === tab) ?? categories[0];
  const tabIndex = categories.findIndex((c) => c.id === category.id);
  const next = categories[tabIndex + 1];

  function pick(q: Question, optionId: string) {
    setSelection((s) => {
      if (q.kind === "single") return { ...s, [q.id]: [optionId] };
      const cur = s[q.id] ?? [];
      return { ...s, [q.id]: cur.includes(optionId) ? cur.filter((x) => x !== optionId) : [...cur, optionId] };
    });
  }

  return (
    <section className="grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="min-w-0">
        <button type="button" onClick={onBack} className="link text-sm">
          ← Cambiar modelo
        </button>
        <h1 className="mt-5 text-4xl md:text-5xl">Acabados del {model.name}</h1>

        <div className="mt-8 border-b border-line">
          <div role="tablist" aria-label="Categorías" className="-mb-px flex gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((c, i) => (
              <button
                key={c.id}
                role="tab"
                type="button"
                aria-selected={c.id === category.id}
                onClick={() => setTab(c.id)}
                className={`shrink-0 border-b-2 pb-3 text-sm transition-colors ${
                  c.id === category.id ? "border-gold text-ivory" : "border-transparent text-silver hover:text-ivory"
                }`}
              >
                <span className={`mr-1.5 tabular-nums ${c.id === category.id ? "text-gold" : "text-silver-dim"}`}>{i + 1}</span>
                {c.title}
              </button>
            ))}
          </div>
        </div>

        <div role="tabpanel" aria-label={category.title} key={category.id} className="step-in mt-10 flex flex-col gap-12">
          {category.questions.map((q) => (
            <fieldset key={q.id}>
              <legend className="font-display text-2xl">{q.label}</legend>
              {(q.help || q.kind === "multi") && (
                <p className="mt-1 text-sm text-silver">
                  {q.help}
                  {q.help && q.kind === "multi" ? ". " : ""}
                  {q.kind === "multi" ? "Podés elegir varios." : ""}
                </p>
              )}
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {q.options.map((o) => {
                  const checked = selection[q.id]?.includes(o.id) ?? false;
                  return (
                    <label
                      key={o.id}
                      className={`surface relative flex cursor-pointer flex-col gap-3 p-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-light ${
                        checked ? "border-gold" : "hover:border-line-strong"
                      }`}
                    >
                      <input
                        type={q.kind === "single" ? "radio" : "checkbox"}
                        name={q.id}
                        checked={checked}
                        onChange={() => pick(q, o.id)}
                        className="sr-only"
                      />
                      {o.swatch && <span className="block h-20 rounded-[4px]" style={{ background: o.swatch }} />}
                      <span className="flex items-center justify-between gap-2 pr-7 text-sm">
                        <span className="font-semibold text-ivory">{o.label}</span>
                        <span className={`tabular-nums ${o.price ? "text-gold" : "text-silver-dim"}`}>
                          {o.price ? `+ ${money(o.price)}` : "Incluido"}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`absolute right-3 bottom-3 grid size-5 place-items-center rounded-full transition-colors ${
                          checked ? "bg-gold text-onyx" : "border border-line-strong"
                        }`}
                      >
                        {checked && <Check />}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="mt-14 flex items-center justify-between gap-4 border-t border-line pt-6">
          {tabIndex > 0 ? (
            <button type="button" onClick={() => setTab(categories[tabIndex - 1].id)} className="link text-sm">
              ← {categories[tabIndex - 1].title}
            </button>
          ) : (
            <span />
          )}
          {next ? (
            <button type="button" onClick={() => setTab(next.id)} className="btn-line px-5 py-3">
              Siguiente: {next.title} →
            </button>
          ) : (
            <button type="button" onClick={onDone} className="btn-gold px-5 py-3">
              Ver contrato
            </button>
          )}
        </div>
      </div>

      <aside className="glass h-fit p-6 lg:sticky lg:top-24">
        <Elevation model={model} dims={false} className="w-full opacity-90" />
        <p className="mt-4 text-sm text-gold">Modelo {model.code}</p>
        <h2 className="text-3xl">{model.name.replace("Modelo ", "")}</h2>
        <dl className="mt-5 flex flex-col gap-2.5 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-silver">Precio base</dt>
            <dd className="tabular-nums">{money(model.basePrice)}</dd>
          </div>
          {paid.length === 0 ? (
            <div className="flex justify-between gap-4">
              <dt className="text-silver">Extras</dt>
              <dd className="text-silver-dim">Ninguno todavía</dd>
            </div>
          ) : (
            paid.map((l) => (
              <div key={l.question} className="flex justify-between gap-4">
                <dt className="text-silver">
                  <span className="block text-xs text-silver-dim">{l.question}</span>
                  {l.answer}
                </dt>
                <dd className="shrink-0 text-gold tabular-nums">+ {money(l.price)}</dd>
              </div>
            ))
          )}
          <div className="mt-3 flex items-baseline justify-between border-t border-line pt-4">
            <dt className="text-silver">Total</dt>
            <dd className="font-display text-3xl font-semibold text-gold-light lining-nums tabular-nums">
              <span aria-hidden="true">{money(total)}</span>
              <span className="sr-only" aria-live="polite">
                {money(model.basePrice + extras)}
              </span>
            </dd>
          </div>
        </dl>
        <button type="button" onClick={onDone} className="btn-gold mt-6 w-full px-5 py-3.5">
          Ver contrato
        </button>
      </aside>
    </section>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
      <path d="M3.5 8.4l2.9 2.9 6-6.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Contrato({
  model,
  selection,
  buyer,
  onBack,
}: {
  model: HomeModel;
  selection: Selection;
  buyer: string;
  onBack: () => void;
}) {
  const rows = lines(selection);
  const extras = extrasTotal(selection);
  const now = new Date();
  const today = new Intl.DateTimeFormat("es-CR", { dateStyle: "long" }).format(now);
  const folio = `LR-${model.code}-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;

  return (
    <section className="py-10">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="link text-sm">
          ← Volver a los acabados
        </button>
        <button type="button" onClick={() => window.print()} className="btn-gold px-5 py-3">
          Imprimir o guardar en PDF
        </button>
      </div>

      {/* El documento va en papel sólido: el vidrio es para la interfaz, no para leer tablas. */}
      <article className="print-plain mx-auto mt-8 max-w-3xl rounded-[4px] bg-paper p-6 text-paper-ink shadow-[0_40px_90px_-40px_rgb(0_0_0/0.9)] sm:p-12">
        <header className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3 border-b border-paper-ink pb-5">
          <div>
            <p className="font-display text-2xl font-semibold tracking-[0.2em]">LUMEN</p>
            <p className="text-xs text-paper-muted">Residencial · {project.place}</p>
          </div>
          <div className="text-xs sm:text-right">
            <p className="text-paper-muted">
              Folio <span className="font-semibold text-paper-ink tabular-nums">{folio}</span>
            </p>
            <p className="mt-0.5 font-semibold text-gold-ink">Documento de ejemplo, sin validez</p>
          </div>
        </header>

        <h1 className="mt-10 text-4xl">Anexo de personalización</h1>
        <p className="mt-4 leading-relaxed text-paper-muted">
          En la fecha {today}, {buyer || "el comprador"} elige las siguientes opciones para su vivienda {model.name} ({model.area} m²) en
          Lumen Residencial, un proyecto ficticio.
        </p>

        <table className="mt-8 w-full text-left text-sm [&_td:last-child]:pr-0 [&_td]:pr-3 [&_th:last-child]:pr-0 [&_th]:pr-3">
          <thead>
            <tr className="border-b border-paper-ink/25 text-paper-muted">
              <th className="py-2 font-semibold">Categoría</th>
              <th className="py-2 font-semibold">Elemento</th>
              <th className="py-2 font-semibold">Elección</th>
              <th className="py-2 text-right font-semibold">Costo</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.question} className="border-b border-paper-ink/10">
                <td className="py-2 text-paper-muted">{r.category}</td>
                <td className="py-2">{r.question}</td>
                <td className="py-2 font-semibold">{r.answer}</td>
                <td className="py-2 text-right tabular-nums">{r.price ? money(r.price) : "Incluido"}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3} className="pt-4 text-right text-paper-muted">
                Precio base
              </td>
              <td className="pt-4 text-right tabular-nums">{money(model.basePrice)}</td>
            </tr>
            <tr>
              <td colSpan={3} className="text-right text-paper-muted">
                Extras
              </td>
              <td className="text-right tabular-nums">{money(extras)}</td>
            </tr>
            <tr className="text-base font-semibold">
              <td colSpan={3} className="pt-3 text-right">
                Total
              </td>
              <td className="pt-3 text-right text-gold-ink tabular-nums">{money(model.basePrice + extras)}</td>
            </tr>
          </tfoot>
        </table>

        <p className="mt-12 border-t border-paper-ink/15 pt-5 text-sm text-paper-muted">
          En el proyecto real, este documento se genera en el servidor desde una plantilla, se convierte a PDF y se envía por correo. En
          esta demo se arma en el navegador.
        </p>
      </article>
    </section>
  );
}

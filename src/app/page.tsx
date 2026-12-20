"use client";

import { useEffect, useMemo, useState } from "react";
import { House } from "@/components/house";
import {
  categories,
  DEMO_PIN,
  defaultSelection,
  extrasTotal,
  lines,
  models,
  money,
  type HomeModel,
  type Question,
  type Selection,
} from "@/data/catalog";

type Step = "inicio" | "pin" | "configurar" | "contrato";

const STORAGE_KEY = "lumen-demo";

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
    <main className="mx-auto max-w-6xl px-5 pb-24">
      <header className="no-print flex items-center justify-between gap-4 py-6">
        <button type="button" onClick={() => setStep("inicio")} className="group flex items-baseline gap-2 text-left">
          <span className="font-display text-3xl font-semibold tracking-[0.18em] text-ivory">LUMEN</span>
          <span className="eyebrow text-gold transition-colors group-hover:text-gold-light">Residencial</span>
        </button>
        <Stepper step={step} />
      </header>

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
  );
}

function Stepper({ step }: { step: Step }) {
  const steps: { id: Step; label: string }[] = [
    { id: "inicio", label: "Modelo" },
    { id: "pin", label: "Acceso" },
    { id: "configurar", label: "Personalizar" },
    { id: "contrato", label: "Contrato" },
  ];
  const current = steps.findIndex((s) => s.id === step);
  return (
    <ol className="glass hidden items-center gap-1 rounded-full p-1 text-sm sm:flex" aria-label="Pasos">
      {steps.map((s, i) => (
        <li key={s.id}>
          <span
            aria-current={i === current ? "step" : undefined}
            className={`block rounded-full px-3.5 py-1.5 ${
              i === current
                ? "bg-gold/15 font-semibold text-gold-light ring-1 ring-gold/50"
                : i < current
                  ? "text-silver"
                  : "text-silver-dim"
            }`}
          >
            <span className="tabular-nums">{i + 1}</span> · {s.label}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Inicio({ onChoose }: { onChoose: (m: HomeModel) => void }) {
  return (
    <>
      <section className="grid items-center gap-10 py-12 md:grid-cols-[1.05fr_1fr] md:py-20">
        <div>
          <p className="eyebrow text-gold">Residencial de ejemplo</p>
          <h1 className="mt-4 text-5xl leading-[1.02] font-medium text-ivory md:text-7xl">
            Personalizá tu casa <em className="font-display text-gold-light italic">antes</em> de mudarte.
          </h1>
          <span aria-hidden="true" className="mt-6 block h-px w-24 bg-linear-to-r from-gold to-silver/40" />
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-silver">
            Elegí tu modelo, escogé acabados y equipamiento, y recibí tu contrato listo para revisar. Todo desde el navegador.
          </p>
          <a href="#modelos" className="btn-gold mt-9 inline-block rounded-full px-7 py-3.5 font-semibold">
            Ver modelos
          </a>
        </div>
        <div className="glass hairline rounded-[2rem] p-6 md:p-8">
          <House levels={2} className="w-full" />
        </div>
      </section>

      <section id="modelos" className="scroll-mt-8 py-10">
        <p className="eyebrow text-silver">Colección</p>
        <h2 className="mt-2 text-4xl font-medium md:text-5xl">Modelos disponibles</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {models.map((m) => (
            <article key={m.id} className="glass hairline flex flex-col rounded-3xl p-5">
              <div className="glass-soft rounded-2xl p-4">
                <House levels={m.levels} className="w-full" />
              </div>
              <h3 className="mt-6 text-3xl font-medium">{m.name}</h3>
              <p className="mt-1 text-silver">{m.blurb}</p>
              <dl className="mt-5 grid grid-cols-4 divide-x divide-line rounded-xl border border-line text-center text-sm">
                <Fact label="m²" value={m.area} />
                <Fact label="Cuartos" value={m.bedrooms} />
                <Fact label="Baños" value={m.bathrooms} />
                <Fact label="Niveles" value={m.levels} />
              </dl>
              <p className="mt-5 flex items-baseline justify-between text-sm text-silver">
                <span className="eyebrow">Desde</span>
                <span className="font-display text-2xl font-semibold text-gold-light lining-nums tabular-nums">{money(m.basePrice)}</span>
              </p>
              <button type="button" onClick={() => onChoose(m)} className="btn-ghost mt-5 rounded-full px-5 py-3 font-semibold">
                Personalizar {m.name}
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function Fact({ label, value }: { label: string; value: number }) {
  return (
    <div className="px-1 py-2.5">
      <dt className="text-xs text-silver-dim">{label}</dt>
      <dd className="mt-0.5 font-semibold text-ivory tabular-nums">{value}</dd>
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
    <section className="mx-auto max-w-md py-12">
      <button type="button" onClick={onBack} className="text-sm text-silver hover:text-gold-light">
        ← Cambiar modelo
      </button>
      <p className="eyebrow mt-6 text-gold">Acceso privado</p>
      <h1 className="mt-2 text-4xl font-medium">Acceso con PIN</h1>
      <p className="mt-3 leading-relaxed text-silver">
        En el proyecto real, ventas genera un PIN de un solo uso para cada comprador del {model.name}. En esta demo usá{" "}
        <strong className="text-gold-light tabular-nums">{DEMO_PIN}</strong>.
      </p>
      <form onSubmit={submit} className="glass hairline mt-8 flex flex-col gap-5 rounded-3xl p-6 md:p-7" noValidate>
        <label className="flex flex-col gap-2 text-sm font-semibold text-silver">
          Nombre completo
          <input
            value={buyer}
            onChange={(e) => setBuyer(e.target.value)}
            autoComplete="name"
            className="field rounded-xl px-3.5 py-3 text-base font-normal outline-none"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-silver">
          PIN
          <input
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
            inputMode="numeric"
            autoComplete="one-time-code"
            aria-describedby={error ? "pin-error" : undefined}
            aria-invalid={Boolean(error)}
            className="field rounded-xl px-3.5 py-3 font-mono text-lg tracking-[0.5em] outline-none"
          />
        </label>
        {error && (
          <p id="pin-error" role="alert" className="text-sm text-alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn-gold mt-1 rounded-full px-5 py-3.5 font-semibold">
          Entrar
        </button>
      </form>
    </section>
  );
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
  const category = categories.find((c) => c.id === tab) ?? categories[0];
  const tabIndex = categories.findIndex((c) => c.id === category.id);

  function pick(q: Question, optionId: string) {
    setSelection((s) => {
      if (q.kind === "single") return { ...s, [q.id]: [optionId] };
      const cur = s[q.id] ?? [];
      return { ...s, [q.id]: cur.includes(optionId) ? cur.filter((x) => x !== optionId) : [...cur, optionId] };
    });
  }

  return (
    <section className="grid gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="min-w-0">
        <button type="button" onClick={onBack} className="text-sm text-silver hover:text-gold-light">
          ← Cambiar modelo
        </button>
        <h1 className="mt-3 text-4xl font-medium md:text-5xl">Personalizá tu {model.name}</h1>

        <div role="tablist" aria-label="Categorías" className="glass mt-7 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              type="button"
              aria-selected={c.id === category.id}
              onClick={() => setTab(c.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                c.id === category.id ? "bg-gold/15 text-gold-light ring-1 ring-gold/50" : "text-silver hover:text-ivory"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div role="tabpanel" aria-label={category.title} className="mt-8 flex flex-col gap-10">
          {category.questions.map((q) => (
            <fieldset key={q.id}>
              <legend className="font-display text-2xl font-medium">{q.label}</legend>
              {q.help && <p className="mt-1 text-sm text-silver">{q.help}</p>}
              {q.kind === "multi" && <p className="mt-1 text-sm text-silver">Podés elegir varios.</p>}
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {q.options.map((o) => {
                  const checked = selection[q.id]?.includes(o.id) ?? false;
                  return (
                    <label
                      key={o.id}
                      className={`glass-soft relative flex cursor-pointer flex-col gap-3 rounded-2xl p-3 transition-[border-color,background-color,box-shadow] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-light ${
                        checked
                          ? "border-gold/80 bg-gold/[0.08] shadow-[0_0_0_1px_rgb(201_169_110/0.35),0_12px_30px_-18px_rgb(201_169_110/0.6)]"
                          : "hover:border-line-strong"
                      }`}
                    >
                      <input
                        type={q.kind === "single" ? "radio" : "checkbox"}
                        name={q.id}
                        checked={checked}
                        onChange={() => pick(q, o.id)}
                        className="sr-only"
                      />
                      {o.swatch && (
                        <span className="block h-16 rounded-xl border border-white/10" style={{ background: o.swatch }} />
                      )}
                      <span className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-semibold text-ivory">{o.label}</span>
                        <span className={`tabular-nums ${o.price ? "text-gold" : "text-silver"}`}>
                          {o.price ? `+ ${money(o.price)}` : "Incluido"}
                        </span>
                      </span>
                      {checked && (
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-gold-light">
                          <Check /> Seleccionado
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="mt-12 flex justify-between gap-3">
          <button
            type="button"
            disabled={tabIndex === 0}
            onClick={() => setTab(categories[tabIndex - 1].id)}
            className="btn-ghost rounded-full px-6 py-2.5 font-semibold disabled:opacity-40"
          >
            Anterior
          </button>
          {tabIndex < categories.length - 1 ? (
            <button
              type="button"
              onClick={() => setTab(categories[tabIndex + 1].id)}
              className="btn-ghost rounded-full px-6 py-2.5 font-semibold"
            >
              Siguiente
            </button>
          ) : (
            <button type="button" onClick={onDone} className="btn-gold rounded-full px-6 py-2.5 font-semibold">
              Ver contrato
            </button>
          )}
        </div>
      </div>

      <aside className="glass hairline h-fit rounded-3xl p-6 lg:sticky lg:top-6">
        <p className="eyebrow text-silver">Resumen</p>
        <h2 className="mt-1 text-2xl font-medium">{model.name}</h2>
        <dl className="mt-5 flex flex-col gap-2.5 text-sm">
          <div className="flex justify-between">
            <dt className="text-silver">Precio base</dt>
            <dd className="tabular-nums">{money(model.basePrice)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-silver">Extras</dt>
            <dd aria-live="polite" className="tabular-nums">
              {money(extras)}
            </dd>
          </div>
          <div className="mt-3 flex items-baseline justify-between border-t border-line pt-4">
            <dt className="eyebrow text-silver">Total</dt>
            <dd className="font-display text-3xl font-semibold text-gold-light lining-nums tabular-nums">{money(model.basePrice + extras)}</dd>
          </div>
        </dl>
        <button type="button" onClick={onDone} className="btn-gold mt-6 w-full rounded-full px-5 py-3.5 font-semibold">
          Ver contrato
        </button>
      </aside>
    </section>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4.8 8.2l2.1 2.1 4.3-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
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
  const today = new Intl.DateTimeFormat("es-CR", { dateStyle: "long" }).format(new Date());

  return (
    <section className="py-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="text-sm text-silver hover:text-gold-light">
          ← Volver a personalizar
        </button>
        <button type="button" onClick={() => window.print()} className="btn-gold rounded-full px-6 py-2.5 font-semibold">
          Imprimir o guardar en PDF
        </button>
      </div>

      {/* El documento va en papel sólido: el vidrio es para la interfaz, no para leer tablas. */}
      <article className="print-plain mx-auto mt-8 max-w-3xl rounded-3xl bg-paper p-6 sm:p-8 text-paper-ink shadow-[0_40px_90px_-40px_rgb(0_0_0/0.9)] ring-1 ring-gold/30 md:p-12">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-gold-ink/30 pb-4">
          <span className="font-display text-xl font-semibold tracking-[0.18em]">LUMEN</span>
          <span className="eyebrow text-gold-ink">Documento de ejemplo, sin validez</span>
        </div>
        <h1 className="mt-8 text-center text-4xl font-medium">Anexo de personalización</h1>
        <p className="mt-6 leading-relaxed text-paper-muted">
          En la fecha {today}, {buyer || "el comprador"} elige las siguientes opciones para su vivienda {model.name} ({model.area} m²) en
          Lumen Residencial, un proyecto ficticio.
        </p>

        <table className="mt-8 w-full text-left text-sm [&_td]:pr-3 [&_th]:pr-3 [&_td:last-child]:pr-0 [&_th:last-child]:pr-0">
          <thead>
            <tr className="border-b border-paper-ink/20 text-paper-muted">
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

        <p className="mt-10 text-sm text-paper-muted">
          En el proyecto real, este documento se genera en el servidor desde una plantilla, se convierte a PDF y se envía por correo. En
          esta demo se arma en el navegador.
        </p>
      </article>
    </section>
  );
}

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
      <header className="no-print flex items-center justify-between py-6">
        <button type="button" onClick={() => setStep("inicio")} className="font-display text-2xl font-semibold">
          Lumen <span className="text-clay">Residencial</span>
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
    <ol className="hidden items-center gap-2 text-sm sm:flex" aria-label="Pasos">
      {steps.map((s, i) => (
        <li key={s.id} className="flex items-center gap-2">
          <span
            aria-current={i === current ? "step" : undefined}
            className={`rounded-full px-3 py-1 ${
              i === current ? "bg-ink text-sand" : i < current ? "bg-sand-2 text-ink" : "text-ink-muted"
            }`}
          >
            {i + 1}. {s.label}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Inicio({ onChoose }: { onChoose: (m: HomeModel) => void }) {
  return (
    <>
      <section className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
        <div>
          <p className="text-sm font-semibold tracking-wide text-clay uppercase">Residencial de ejemplo</p>
          <h1 className="mt-3 text-4xl leading-tight font-semibold md:text-6xl">Personalizá tu casa antes de mudarte.</h1>
          <p className="mt-5 max-w-lg text-lg text-ink-muted">
            Elegí tu modelo, escogé acabados y equipamiento, y recibí tu contrato listo para revisar. Todo desde el navegador.
          </p>
          <a href="#modelos" className="mt-8 inline-block rounded-md bg-forest px-6 py-3 font-semibold text-white">
            Ver modelos
          </a>
        </div>
        <House levels={2} className="w-full drop-shadow-sm" />
      </section>

      <section id="modelos" className="scroll-mt-8 py-10">
        <h2 className="text-3xl font-semibold md:text-4xl">Modelos disponibles</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {models.map((m) => (
            <article key={m.id} className="flex flex-col rounded-2xl border border-line bg-white p-5">
              <div className="rounded-xl bg-sand-2 p-4">
                <House levels={m.levels} className="w-full" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold">{m.name}</h3>
              <p className="mt-1 text-ink-muted">{m.blurb}</p>
              <dl className="mt-4 grid grid-cols-4 gap-2 text-center text-sm">
                <Fact label="m²" value={m.area} />
                <Fact label="Cuartos" value={m.bedrooms} />
                <Fact label="Baños" value={m.bathrooms} />
                <Fact label="Niveles" value={m.levels} />
              </dl>
              <p className="mt-4 text-sm text-ink-muted">
                Desde <span className="font-semibold text-ink">{money(m.basePrice)}</span>
              </p>
              <button
                type="button"
                onClick={() => onChoose(m)}
                className="mt-5 rounded-md bg-ink px-5 py-3 font-semibold text-sand transition-transform hover:-translate-y-0.5"
              >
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
    <div className="rounded-lg bg-sand p-2">
      <dt className="text-xs text-ink-muted">{label}</dt>
      <dd className="font-semibold">{value}</dd>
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
      <button type="button" onClick={onBack} className="text-sm text-ink-muted hover:text-ink">
        ← Cambiar modelo
      </button>
      <h1 className="mt-4 text-3xl font-semibold">Acceso con PIN</h1>
      <p className="mt-2 text-ink-muted">
        En el proyecto real, ventas genera un PIN de un solo uso para cada comprador del {model.name}. En esta demo usá{" "}
        <strong className="text-ink">{DEMO_PIN}</strong>.
      </p>
      <form onSubmit={submit} className="mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-white p-6" noValidate>
        <label className="flex flex-col gap-1.5 text-sm font-semibold">
          Nombre completo
          <input
            value={buyer}
            onChange={(e) => setBuyer(e.target.value)}
            autoComplete="name"
            className="rounded-md border border-line px-3 py-2.5 font-normal"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold">
          PIN
          <input
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
            inputMode="numeric"
            autoComplete="one-time-code"
            aria-describedby={error ? "pin-error" : undefined}
            aria-invalid={Boolean(error)}
            className="rounded-md border border-line px-3 py-2.5 font-mono text-lg tracking-[0.5em]"
          />
        </label>
        {error && (
          <p id="pin-error" role="alert" className="text-sm text-clay">
            {error}
          </p>
        )}
        <button type="submit" className="rounded-md bg-forest px-5 py-3 font-semibold text-white">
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
    <section className="grid gap-8 py-8 lg:grid-cols-[1fr_320px]">
      <div>
        <button type="button" onClick={onBack} className="text-sm text-ink-muted hover:text-ink">
          ← Cambiar modelo
        </button>
        <h1 className="mt-3 text-3xl font-semibold">Personalizá tu {model.name}</h1>

        <div role="tablist" aria-label="Categorías" className="mt-6 flex gap-2 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              type="button"
              aria-selected={c.id === category.id}
              onClick={() => setTab(c.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
                c.id === category.id ? "bg-ink text-sand" : "bg-white text-ink-muted hover:text-ink"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div role="tabpanel" aria-label={category.title} className="mt-6 flex flex-col gap-8">
          {category.questions.map((q) => (
            <fieldset key={q.id}>
              <legend className="text-lg font-semibold">{q.label}</legend>
              {q.help && <p className="text-sm text-ink-muted">{q.help}</p>}
              {q.kind === "multi" && <p className="text-sm text-ink-muted">Podés elegir varios.</p>}
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {q.options.map((o) => {
                  const checked = selection[q.id]?.includes(o.id) ?? false;
                  return (
                    <label
                      key={o.id}
                      className={`flex cursor-pointer flex-col gap-3 rounded-xl border-2 bg-white p-3 transition-colors ${
                        checked ? "border-forest" : "border-transparent hover:border-line"
                      }`}
                    >
                      <input
                        type={q.kind === "single" ? "radio" : "checkbox"}
                        name={q.id}
                        checked={checked}
                        onChange={() => pick(q, o.id)}
                        className="sr-only"
                      />
                      {o.swatch && <span className="block h-16 rounded-lg border border-line" style={{ background: o.swatch }} />}
                      <span className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-semibold">{o.label}</span>
                        <span className="text-ink-muted">{o.price ? `+ ${money(o.price)}` : "Incluido"}</span>
                      </span>
                      {checked && <span className="text-xs font-semibold text-forest">Seleccionado</span>}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="mt-10 flex justify-between">
          <button
            type="button"
            disabled={tabIndex === 0}
            onClick={() => setTab(categories[tabIndex - 1].id)}
            className="rounded-md border border-line px-5 py-2.5 font-semibold disabled:opacity-40"
          >
            Anterior
          </button>
          {tabIndex < categories.length - 1 ? (
            <button
              type="button"
              onClick={() => setTab(categories[tabIndex + 1].id)}
              className="rounded-md bg-ink px-5 py-2.5 font-semibold text-sand"
            >
              Siguiente
            </button>
          ) : (
            <button type="button" onClick={onDone} className="rounded-md bg-forest px-5 py-2.5 font-semibold text-white">
              Ver contrato
            </button>
          )}
        </div>
      </div>

      <aside className="h-fit rounded-2xl border border-line bg-white p-5 lg:sticky lg:top-6">
        <h2 className="text-xl font-semibold">Resumen</h2>
        <dl className="mt-4 flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink-muted">{model.name}</dt>
            <dd>{money(model.basePrice)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-muted">Extras</dt>
            <dd aria-live="polite">{money(extras)}</dd>
          </div>
          <div className="mt-2 flex justify-between border-t border-line pt-3 text-base font-semibold">
            <dt>Total</dt>
            <dd>{money(model.basePrice + extras)}</dd>
          </div>
        </dl>
        <button type="button" onClick={onDone} className="mt-5 w-full rounded-md bg-forest px-5 py-3 font-semibold text-white">
          Ver contrato
        </button>
      </aside>
    </section>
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
        <button type="button" onClick={onBack} className="text-sm text-ink-muted hover:text-ink">
          ← Volver a personalizar
        </button>
        <button type="button" onClick={() => window.print()} className="rounded-md bg-forest px-5 py-2.5 font-semibold text-white">
          Imprimir o guardar en PDF
        </button>
      </div>

      <article className="mx-auto mt-6 max-w-3xl rounded-2xl border border-line bg-white p-8 md:p-12">
        <p className="text-center text-sm font-semibold tracking-wide text-clay uppercase">Documento de ejemplo, sin validez</p>
        <h1 className="mt-2 text-center text-3xl font-semibold">Anexo de personalización</h1>
        <p className="mt-6 text-ink-muted">
          En la fecha {today}, {buyer || "el comprador"} elige las siguientes opciones para su vivienda {model.name} ({model.area} m²) en
          Lumen Residencial, un proyecto ficticio.
        </p>

        <table className="mt-8 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-ink-muted">
              <th className="py-2 font-semibold">Categoría</th>
              <th className="py-2 font-semibold">Elemento</th>
              <th className="py-2 font-semibold">Elección</th>
              <th className="py-2 text-right font-semibold">Costo</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.question} className="border-b border-line">
                <td className="py-2 text-ink-muted">{r.category}</td>
                <td className="py-2">{r.question}</td>
                <td className="py-2 font-semibold">{r.answer}</td>
                <td className="py-2 text-right">{r.price ? money(r.price) : "Incluido"}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3} className="pt-4 text-right">Precio base</td>
              <td className="pt-4 text-right">{money(model.basePrice)}</td>
            </tr>
            <tr>
              <td colSpan={3} className="text-right">Extras</td>
              <td className="text-right">{money(extras)}</td>
            </tr>
            <tr className="text-base font-semibold">
              <td colSpan={3} className="pt-2 text-right">Total</td>
              <td className="pt-2 text-right">{money(model.basePrice + extras)}</td>
            </tr>
          </tfoot>
        </table>

        <p className="mt-10 text-sm text-ink-muted">
          En el proyecto real, este documento se genera en el servidor desde una plantilla, se convierte a PDF y se envía por correo. En
          esta demo se arma en el navegador.
        </p>
      </article>
    </section>
  );
}

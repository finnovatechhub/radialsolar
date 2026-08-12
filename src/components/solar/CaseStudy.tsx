import { ArrowDown } from "lucide-react";

interface CaseStudyProps {
  billBefore?: string | null;
  billAfter?: string | null;
  powerKwp?: number | null;
  savingsLabel?: string | null;
  paybackLabel?: string | null;
}

export function CaseStudy({
  billBefore,
  billAfter,
  powerKwp,
  savingsLabel,
  paybackLabel,
}: CaseStudyProps) {
  const stats = [
    { label: "Conta antes", value: billBefore },
    { label: "Conta depois", value: billAfter },
    { label: "Potência instalada", value: powerKwp ? `${powerKwp} kWp` : null },
    { label: "Economia estimada", value: savingsLabel },
    { label: "Payback aproximado", value: paybackLabel },
  ];

  return (
    <div className="rounded-2xl border border-line-strong bg-surface p-8 md:p-10">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Antes</span>
        <ArrowDown className="size-4 text-orange" strokeWidth={1.75} />
        <span className="font-display text-lg font-bold text-white">Radial Solar</span>
        <ArrowDown className="size-4 text-orange" strokeWidth={1.75} />
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Depois</span>
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {stat.label}
            </dt>
            <dd className="mt-2 font-display text-xl font-bold text-white">{stat.value ?? "—"}</dd>
          </div>
        ))}
      </dl>

      {!billBefore && (
        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-soft">
          Dados reais deste projeto em processo de documentação.
        </p>
      )}
    </div>
  );
}

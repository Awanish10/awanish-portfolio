import React from 'react';
import {
  Activity,
  ChevronRight,
  Cloud,
  Database,
  Globe,
  Lock,
  Server,
  Workflow,
} from 'lucide-react';
import { capabilities } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

const iconMap = {
  backend: Server,
  cloud: Cloud,
  database: Database,
  devops: Workflow,
};

const archFlow = [
  { label: 'Client', sub: 'React / Web', icon: Globe },
  { label: 'CloudFront', sub: 'CDN & Edge', icon: Cloud },
  { label: 'Cognito / OIDC', sub: 'IAM Security', icon: Lock },
  { label: 'Lambda / ECS', sub: 'Node.js APIs', icon: Server },
  { label: 'RDS / S3', sub: 'SQL & Storage', icon: Database },
  { label: 'CloudWatch', sub: 'Logs & Alerts', icon: Activity },
];

export default function Capabilities() {
  const [gridRef, gridVisible] = useReveal();
  const [flowRef, flowVisible] = useReveal();

  return (
    <section id="capabilities" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Engineering Focus"
          title="Systems built for real-world traffic"
          description="From high-concurrency exam engines to event-driven AWS architectures, I focus on reliability, security, and clean backend design."
        />

        <div
          ref={gridRef}
          className={`grid sm:grid-cols-2 gap-5 reveal ${gridVisible ? 'is-visible' : ''}`}
        >
          {capabilities.map((cap, idx) => {
            const Icon = iconMap[cap.id] || Server;
            return (
              <div
                key={cap.id}
                className="group relative rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/80 dark:bg-surface-900/60 p-6 hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-0.5"
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="h-11 w-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {cap.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {cap.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cap.metrics.map((m) => (
                    <span
                      key={m}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-surface-800/90 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Cloud Reference Flow */}
        <div
          ref={flowRef}
          className={`mt-10 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/70 dark:bg-surface-900/50 p-5 sm:p-6 reveal ${
            flowVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Typical AWS Request Pipeline
            </div>
            <div className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
              Serverless & Containerized Architecture
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {archFlow.map((node, index) => {
              const Icon = node.icon;
              return (
                <React.Fragment key={node.label}>
                  <div className="flex md:flex-col items-center gap-3 md:gap-2 flex-1 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-surface-950/70 px-3.5 py-3 text-left md:text-center hover:border-emerald-500/40 transition-colors">
                    <div className="h-9 w-9 shrink-0 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-900 dark:text-white leading-tight">
                        {node.label}
                      </div>
                      <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {node.sub}
                      </div>
                    </div>
                  </div>
                  {index < archFlow.length - 1 && (
                    <ChevronRight
                      className="hidden md:block h-4 w-4 text-slate-400 dark:text-slate-600 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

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
    <section id="capabilities" className="py-20 sm:py-24 relative border-t border-neutral-200 dark:border-neutral-800">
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
                className="group relative rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-surface-900 p-6 hover:border-black dark:hover:border-white transition-all duration-300 hover:-translate-y-0.5"
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="h-11 w-11 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-black dark:text-white mb-2">
                  {cap.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                  {cap.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cap.metrics.map((m) => (
                    <span
                      key={m}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700"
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
          className={`mt-10 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-surface-900 p-5 sm:p-6 reveal ${
            flowVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div className="font-mono text-xs uppercase tracking-wider text-black dark:text-white font-semibold">
              Typical AWS Request Pipeline
            </div>
            <div className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
              Serverless & Containerized Architecture
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {archFlow.map((node, index) => {
              const Icon = node.icon;
              return (
                <React.Fragment key={node.label}>
                  <div className="flex md:flex-col items-center gap-3 md:gap-2 flex-1 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black px-3.5 py-3 text-left md:text-center hover:border-black dark:hover:border-white transition-colors">
                    <div className="h-9 w-9 shrink-0 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-black dark:text-white border border-neutral-200 dark:border-neutral-800 flex items-center justify-center">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-black dark:text-white leading-tight">
                        {node.label}
                      </div>
                      <div className="font-mono text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                        {node.sub}
                      </div>
                    </div>
                  </div>
                  {index < archFlow.length - 1 && (
                    <ChevronRight
                      className="hidden md:block h-4 w-4 text-neutral-400 dark:text-neutral-600 shrink-0"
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

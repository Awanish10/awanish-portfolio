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
  { label: 'Users', sub: 'Web / Mobile', icon: Globe },
  { label: 'CloudFront', sub: 'Fast CDN', icon: Cloud },
  { label: 'Cognito / IAM', sub: 'Secure Auth', icon: Lock },
  { label: 'Lambda / ECS', sub: 'Node.js APIs', icon: Server },
  { label: 'RDS / S3', sub: 'Data & Files', icon: Database },
  { label: 'CloudWatch', sub: '24×7 Health', icon: Activity },
];

export default function Capabilities() {
  const [gridRef, gridVisible] = useReveal();
  const [flowRef, flowVisible] = useReveal();

  return (
    <section
      id="capabilities"
      className="py-20 sm:py-24 bg-white dark:bg-surface-900/40 border-t border-neutral-200/80 dark:border-neutral-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="What I Do"
          title="Built for speed, scale & peace of mind"
          description="Clear, dependable engineering across APIs, databases, and cloud infrastructure—so products stay fast even under heavy load."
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
                className="group relative rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-[#fafafa] dark:bg-surface-900 p-7 card-elevated transition-all duration-300 hover:-translate-y-0.5 hover:bg-white dark:hover:bg-surface-850"
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="h-12 w-12 rounded-2xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-white dark:bg-black text-neutral-500 border border-neutral-200 dark:border-neutral-800">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-black dark:text-white mb-2.5">
                  {cap.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5">
                  {cap.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cap.metrics.map((m) => (
                    <span
                      key={m}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-white dark:bg-black text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-800"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Visual Architecture Flow */}
        <div
          ref={flowRef}
          className={`mt-10 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-[#fafafa] dark:bg-surface-900 p-6 sm:p-7 card-elevated reveal ${
            flowVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="font-display text-base font-bold text-black dark:text-white">
                How requests flow in my AWS setups
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                A simple look at the end-to-end cloud architecture behind production apps.
              </p>
            </div>
            <span className="self-start sm:self-auto font-mono text-[11px] px-3 py-1 rounded-full bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300">
              Serverless + ECS
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:items-center gap-3">
            {archFlow.map((node, index) => {
              const Icon = node.icon;
              return (
                <React.Fragment key={node.label}>
                  <div className="flex flex-col items-center text-center flex-1 rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-black px-3 py-4 hover:-translate-y-0.5 transition-all card-elevated">
                    <div className="h-10 w-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-black dark:text-white flex items-center justify-center mb-2.5">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="text-xs font-semibold text-black dark:text-white leading-tight">
                      {node.label}
                    </div>
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {node.sub}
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

import { useScrollReveal } from '../hooks/useScrollReveal';

interface SectionTitleProps {
  title: string;
  subtitle: string;
  badge?: string;
}

export default function SectionTitle({ title, subtitle, badge }: SectionTitleProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div ref={ref} className={`text-center mb-16 reveal ${isVisible ? 'visible' : ''}`}>
      {badge && (
        <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest uppercase rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 gradient-text">
        {title}
      </h2>
      <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
        {subtitle}
      </p>
      <div className="mt-6 flex items-center justify-center gap-2">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-sky-500/50" />
        <div className="h-1.5 w-1.5 rounded-full bg-sky-500" />
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-sky-500/50" />
      </div>
    </div>
  );
}

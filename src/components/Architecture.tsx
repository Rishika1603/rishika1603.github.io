import { motion } from 'framer-motion';
import type { ArchitectureLayer } from '../data/projects';

export default function Architecture({ layers }: { layers: ArchitectureLayer[] }) {
  return (
    <div className="relative">
      <span
        className="absolute bottom-3 left-[7px] top-3 w-px bg-gradient-to-b from-iris/60 via-white/15 to-transparent"
        aria-hidden="true"
      />
      <div className="space-y-6">
        {layers.map((layer, index) => (
          <motion.div
            key={layer.title}
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid gap-3 pl-8 sm:grid-cols-[10.5rem_1fr] sm:gap-6"
          >
            <span className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center">
              <span className="h-[7px] w-[7px] rounded-full bg-iris ring-4 ring-void" />
            </span>
            <div className="flex items-baseline gap-2 pt-0.5">
              <span className="font-mono text-[9px] tracking-[0.18em] text-gold">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="font-mono text-[10px] tracking-[0.18em] text-chalk">
                {layer.title.toUpperCase()}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {layer.nodes.map((node) => (
                <span
                  key={node}
                  className="border border-white/10 bg-graphite/60 px-3 py-1.5 text-xs leading-snug text-chalk/90"
                >
                  {node}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

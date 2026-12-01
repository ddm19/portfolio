import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { m } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faCheck, faInbox, faPaperPlane, faTableCells, faWandMagicSparkles } from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import styles from './HeroFlow.module.scss';

type Point = [number, number];
type NodeId = 'trigger' | 'ai' | 'saved' | 'replied' | 'notified';

interface FlowNode {
  id: NodeId;
  icon: IconDefinition;
  wide: Point;
  narrow: Point;
  phase: number;
  output?: boolean;
}

const WIDE = { width: 600, height: 360 };
const NARROW = { width: 300, height: 370 };
const CYCLE = 3.6;
const INTRO = 1.8;
const TUCK = 18;

const NODES: FlowNode[] = [
  { id: 'trigger', icon: faInbox, wide: [70, 180], narrow: [150, 40], phase: 0 },
  { id: 'ai', icon: faWandMagicSparkles, wide: [285, 180], narrow: [150, 150], phase: 0.36 },
  { id: 'saved', icon: faTableCells, wide: [520, 60], narrow: [48, 290], phase: 0.78, output: true },
  { id: 'replied', icon: faPaperPlane, wide: [520, 180], narrow: [150, 290], phase: 0.78, output: true },
  { id: 'notified', icon: faWhatsapp, wide: [520, 300], narrow: [252, 290], phase: 0.78, output: true },
];

const EDGES: { from: NodeId; to: NodeId; phase: number }[] = [
  { from: 'trigger', to: 'ai', phase: 0.06 },
  { from: 'ai', to: 'saved', phase: 0.46 },
  { from: 'ai', to: 'replied', phase: 0.46 },
  { from: 'ai', to: 'notified', phase: 0.46 },
];

const nodeById = (id: NodeId) => NODES.find((node) => node.id === id)!;

const widePath = ([x1, y1]: Point, [x2, y2]: Point) => {
  const start = x1 + TUCK;
  const end = x2 - TUCK;
  const dx = (end - start) / 2;
  return `M${start} ${y1} C${start + dx} ${y1}, ${end - dx} ${y2}, ${end} ${y2}`;
};

const narrowPath = ([x1, y1]: Point, [x2, y2]: Point) => {
  const start = y1 + TUCK;
  const end = y2 - TUCK;
  const dy = (end - start) / 2;
  return `M${x1} ${start} C${x1} ${start + dy}, ${x2} ${end - dy}, ${x2} ${end}`;
};

const loopDelay = (phase: number) => `${INTRO + phase * CYCLE}s`;

function Connectors({ layout }: { layout: 'wide' | 'narrow' }) {
  const box = layout === 'wide' ? WIDE : NARROW;
  const build = layout === 'wide' ? widePath : narrowPath;

  return (
    <svg className={`${styles.edges} ${styles[layout]}`} viewBox={`0 0 ${box.width} ${box.height}`} aria-hidden="true">
      {EDGES.map((edge, index) => {
        const d = build(nodeById(edge.from)[layout], nodeById(edge.to)[layout]);
        return (
          <g key={`${edge.from}-${edge.to}`}>
            <m.path
              d={d}
              className={styles.edge}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.7 + index * 0.12, ease: 'easeInOut' }}
            />
            <path
              d={d}
              pathLength={1}
              className={styles.pulse}
              style={{ animationDelay: loopDelay(edge.phase), animationDuration: `${CYCLE}s` }}
            />
          </g>
        );
      })}
    </svg>
  );
}

export default function HeroFlow() {
  const { t } = useTranslation();

  return (
    <div className={styles.flow}>
      <div className={styles.toolbar}>
        <span className={styles.status}>
          <span className={styles.statusDot} />
          {t('hero.flow.status')}
        </span>
        <span className={styles.toolbarName}>{t('hero.flow.name')}</span>
      </div>

      <m.div
        className={styles.message}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <p className={styles.messageMeta}>{t('hero.flow.source')}</p>
        <p className={styles.messageText}>{t('hero.flow.message')}</p>
      </m.div>

      <div className={styles.canvas}>
        <Connectors layout="wide" />
        <Connectors layout="narrow" />
        {NODES.map((node, index) => {
          const style = {
            '--x': `${(node.wide[0] / WIDE.width) * 100}%`,
            '--y': `${(node.wide[1] / WIDE.height) * 100}%`,
            '--nx': `${(node.narrow[0] / NARROW.width) * 100}%`,
            '--ny': `${(node.narrow[1] / NARROW.height) * 100}%`,
            '--glow-delay': loopDelay(node.phase),
            '--cycle': `${CYCLE}s`,
          } as CSSProperties;
          return (
            <m.div
              key={node.id}
              className={`${styles.node} ${node.id === 'ai' ? styles.nodeAi : ''}`}
              style={style}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.45 + index * 0.12 }}
            >
              <span className={styles.tile}>
                <FontAwesomeIcon icon={node.icon} />
                {node.output && (
                  <m.span
                    className={styles.check}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: INTRO + node.phase * CYCLE, type: 'spring', stiffness: 400, damping: 18 }}
                  >
                    <FontAwesomeIcon icon={faCheck} />
                  </m.span>
                )}
              </span>
              <span className={styles.label}>{t(`hero.flow.nodes.${node.id}`)}</span>
            </m.div>
          );
        })}
      </div>

      <p className={styles.caption}>{t('hero.flow.caption')}</p>
    </div>
  );
}

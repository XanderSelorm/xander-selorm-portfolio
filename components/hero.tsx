import { FunctionComponent, ReactNode, useEffect, useRef } from 'react';
import Section from './section';
import MouseAnimation from './mouse-animation';
import { cn } from 'lib/utils';

interface IProps {
  children: ReactNode;
  showMouseAnimation?: boolean;
  centerText?: boolean;
  isFullHeight?: boolean;
  className?: string;
  ghostWords?: string[];
  orbVariant?: 'default' | 'shifted' | 'subtle';
}

const GHOST_POSITIONS = [
  'top-[15%] left-0',
  'top-[45%] left-1/3',
  'top-[70%] right-0',
];

const Hero: FunctionComponent<IProps> = ({
  children,
  showMouseAnimation = false,
  centerText = false,
  isFullHeight = false,
  className,
  ghostWords = ['BUILD', 'INTENTIONALLY'],
  orbVariant = 'default',
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const current = useRef({ x1: 0, y1: 0, x2: 0, y2: 0, xg: 0, yg: 0 });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Respect user's motion preference
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    // Run the loop only while the layers are catching up to the mouse; it stops once settled.
    const start = () => {
      if (rafId.current === null) rafId.current = requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = section.getBoundingClientRect();
      mouse.current = {
        x: (e.clientX - left) / width - 0.5,
        y: (e.clientY - top) / height - 0.5,
      };
      start();
    };

    const onMouseLeave = () => {
      mouse.current = { x: 0, y: 0 };
      start();
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const tick = () => {
      const { x, y } = mouse.current;
      const c = current.current;

      c.x1 = lerp(c.x1, x * 70, 0.4);
      c.y1 = lerp(c.y1, y * 50, 0.4);
      c.x2 = lerp(c.x2, x * -45, 0.3);
      c.y2 = lerp(c.y2, y * -35, 0.3);
      c.xg = lerp(c.xg, x * 12, 0.06);
      c.yg = lerp(c.yg, y * 10, 0.06);

      if (orb1Ref.current)
        orb1Ref.current.style.transform = `translate(${c.x1}px, ${c.y1}px)`;
      if (orb2Ref.current)
        orb2Ref.current.style.transform = `translate(${c.x2}px, ${c.y2}px)`;
      if (gridRef.current)
        gridRef.current.style.backgroundPosition = `${c.xg}px ${c.yg}px`;

      const settled =
        Math.abs(c.x1 - x * 70) < 0.1 && Math.abs(c.y1 - y * 50) < 0.1 &&
        Math.abs(c.x2 - x * -45) < 0.1 && Math.abs(c.y2 - y * -35) < 0.1 &&
        Math.abs(c.xg - x * 12) < 0.1 && Math.abs(c.yg - y * 10) < 0.1;
      rafId.current = settled ? null : requestAnimationFrame(tick);
    };

    section.addEventListener('mousemove', onMouseMove);
    section.addEventListener('mouseleave', onMouseLeave);

    return () => {
      section.removeEventListener('mousemove', onMouseMove);
      section.removeEventListener('mouseleave', onMouseLeave);
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <Section
      isFullWidth
      isContentCentered
      hasInnerContainerWidth={false}
      className={cn(
        // px-0: the inner container pads the content; padding here too would double it below max-w-6xl
        'relative text-foreground flex flex-col items-start overflow-hidden px-0 sm:px-0 lg:px-0',
        isFullHeight && 'min-h-[85vh] h-[100dvh] justify-center',
        className,
      )}
      ref={sectionRef}
    >
      {/* Background fades out toward the bottom so it blends into the next section instead of ending in a hard edge */}
      <div
        className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_55%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
        aria-hidden="true"
      >
        <div ref={orb1Ref} className={cn('hero-orb hero-orb-1', orbVariant !== 'default' && `hero-orb-1--${orbVariant}`)} />
        <div ref={orb2Ref} className={cn('hero-orb hero-orb-2', orbVariant !== 'default' && `hero-orb-2--${orbVariant}`)} />
        <div ref={gridRef} className="hero-grid" />
      </div>
      <Section
        isFullWidth
        isContentCentered={centerText}
        className={'!px-0 h-full'}
      >
        {ghostWords.map((word, i) => (
          <div key={word} className={cn('ghost-text', GHOST_POSITIONS[i % GHOST_POSITIONS.length])}>
            {word}
          </div>
        ))}
        {children}
      </Section>
      {showMouseAnimation ? (
        <MouseAnimation className="cursor-pointer hidden xs:block" />
      ) : null}
    </Section>
  );
};

export default Hero;

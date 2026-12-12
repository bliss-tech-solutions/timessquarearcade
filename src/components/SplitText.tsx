import { createElement, Fragment, type ReactNode } from 'react';

type Tag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div' | 'span';

interface SplitTextProps {
  text: string;
  as?: Tag;
  className?: string;
  /** "rise": words slide up from a mask on scroll; "scrub": words brighten while scrolling */
  mode?: 'rise' | 'scrub' | 'static';
  delay?: number;
  /** words to render in the accent (italic gold) style */
  accent?: string[];
  children?: ReactNode;
}

/**
 * Splits text into word spans that the scroll-animation hook targets.
 * Use "\n" in text to force a line break.
 */
export function SplitText({ text, as = 'h2', className, mode = 'rise', delay, accent = [] }: SplitTextProps) {
  const lines = text.split('\n');
  const accentSet = new Set(accent.map((w) => w.toLowerCase()));

  const content = lines.map((line, li) => (
    <Fragment key={li}>
      {line
        .split(' ')
        .filter(Boolean)
        .map((word, wi) => {
          const isAccent = accentSet.has(word.toLowerCase().replace(/[.,!?—–]/g, ''));
          return mode === 'scrub' ? (
            <span key={wi} className={`sw ${isAccent ? 'accent' : ''}`}>
              {word}{' '}
            </span>
          ) : (
            <Fragment key={wi}>
              <span className={`sw-o ${isAccent ? 'accent' : ''}`}>
                <span className="sw-i">{word}</span>
              </span>{' '}
            </Fragment>
          );
        })}
      {li < lines.length - 1 && <br />}
    </Fragment>
  ));

  const props: Record<string, unknown> = { className, 'aria-label': text.replace(/\n/g, ' ') };
  if (mode === 'rise') props['data-split'] = '';
  if (mode === 'scrub') props['data-scrub-words'] = '';
  if (delay) props['data-delay'] = delay;

  return createElement(as, props, <span aria-hidden="true">{content}</span>);
}

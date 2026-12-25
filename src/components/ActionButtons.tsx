import ExternalLink from './ExternalLink';

export type Action = { label: string; href: string };

/**
 * A project's two calls to action: the live application (primary) and its
 * source code or documentation (secondary), each opening in a new tab.
 */
export default function ActionButtons({ primary, secondary, className }: { primary: Action; secondary: Action; className?: string }) {
  return (
    <div className={className ? `try-it__actions ${className}` : 'try-it__actions'}>
      <ExternalLink href={primary.href} className="button button--primary">
        {primary.label}
      </ExternalLink>
      <ExternalLink href={secondary.href} className="button button--secondary">
        {secondary.label}
      </ExternalLink>
    </div>
  );
}

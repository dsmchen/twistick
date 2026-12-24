interface Props {
  text?: string | null;
  email?: string | null;
  emailSubject?: string | null;
  size?: 'sm' | 'md';
}

export default function CallToAction({
  text,
  email,
  emailSubject,
  size = 'md',
}: Props) {
  if (!text || !email) return null;

  const sizeClassName = size === 'sm' ? 'h-10 px-4 text-sm' : 'h-12 px-5';
  const query = emailSubject
    ? `?subject=${encodeURIComponent(emailSubject)}`
    : '';

  return (
    <a
      className={`${sizeClassName} flex items-center justify-center rounded-full bg-accent font-semibold text-foreground transition-colors hover:bg-muted hover:text-background dark:text-background dark:hover:text-foreground`}
      href={`mailto:${email}${query}`}
    >
      {text}
    </a>
  );
}

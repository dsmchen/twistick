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

  const sizeClassName = size === 'sm' ? 'h-10 px-4' : 'h-12 px-5';
  const query = emailSubject
    ? `?subject=${encodeURIComponent(emailSubject)}`
    : '';

  return (
    <a
      className={`${sizeClassName} flex items-center justify-center rounded-full bg-foreground text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]`}
      href={`mailto:${email}${query}`}
    >
      {text}
    </a>
  );
}

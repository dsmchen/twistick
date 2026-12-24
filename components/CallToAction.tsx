interface Props {
  text: string | null | undefined;
  email: string;
}

export default function CallToAction({ text, email }: Props) {
  if (!text) return null;

  return (
    <a
      className="flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
      href={`mailto:${email}`}
    >
      {text}
    </a>
  );
}

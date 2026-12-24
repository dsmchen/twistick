interface Props {
  text: string | null | undefined;
  email: string | null | undefined;
  emailSubject: string | null | undefined;
}

export default function CallToAction({ text, email, emailSubject }: Props) {
  if (!text) return null;
  if (!email) return null;
  if (!emailSubject) return null;

  return (
    <a
      className="flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
      href={`mailto:${email}?subject=${emailSubject}`}
    >
      {text}
    </a>
  );
}

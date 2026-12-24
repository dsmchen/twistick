import { RichText } from '@graphcms/rich-text-react-renderer';
import { getTwistickHeader, getHomePage } from '@/lib/actions';
import CallToAction from '@/components/CallToAction';

export default async function Home() {
  const header = await getTwistickHeader();
  const page = await getHomePage();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <header className="flex justify-center fixed top-0 left-0 right-0 z-50 bg-white dark:bg-black">
        <div className="flex justify-between items-center w-full max-w-3xl p-4 sm:px-16">
          <span className="font-display text-lg font-semibold text-black dark:text-zinc-50">
            {header?.title}
          </span>
          <CallToAction
            text={page?.callToActionText}
            email={page?.callToActionEmail}
            emailSubject={page?.callToActionEmailSubject}
            size="sm"
          />
        </div>
      </header>
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-6 sm:px-16 bg-white dark:bg-black sm:items-start">
        <section className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="font-display max-w-xs text-3xl font-semibold text-black dark:text-zinc-50">
            {page?.heading}
          </h1>
          <h2 className="max-w-xs text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            {page?.subheading}
          </h2>
          <CallToAction
            text={page?.callToActionText}
            email={page?.callToActionEmail}
            emailSubject={page?.callToActionEmailSubject}
          />
        </section>
        <section className="text-base font-medium">
          {page?.richText && (
            <RichText
              content={page.richText.raw}
              renderers={{
                h2: ({ children }) => {
                  return (
                    <h2 className="after:mt-2 after:block after:h-0.5 after:w-12 after:bg-accent after:content-[''] text-2xl font-semibold tracking-tight text-black dark:text-zinc-50 mt-14 sm:mt-20 mb-4">
                      {children}
                    </h2>
                  );
                },
                h3: ({ children }) => {
                  return (
                    <h3 className="text-xl font-semibold tracking-tight text-black dark:text-zinc-50 my-4">
                      {children}
                    </h3>
                  );
                },
                bold: ({ children }) => <strong>{children}</strong>,
                p: ({ children }) => <p className="my-4">{children}</p>,
                ul: ({ children }) => (
                  <ul className="list-disc pl-5 my-4">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal pl-5 my-4">{children}</ol>
                ),
                li: ({ children }) => <li className="pl-1">{children}</li>,
                a: ({ href, children }) => {
                  return (
                    <a href={href} className="underline hover:no-underline">
                      {children}
                    </a>
                  );
                },
              }}
            />
          )}
          <section className="flex justify-center mt-20 sm:justify-start">
            <CallToAction
              text={page?.callToActionText}
              email={page?.callToActionEmail}
              emailSubject={page?.callToActionEmailSubject}
            />
          </section>
        </section>
      </main>
    </div>
  );
}

import { RichText } from '@graphcms/rich-text-react-renderer';
import { getTwistickHeader, getHomePage } from '@/lib/actions';
import CallToAction from '@/components/CallToAction';

export default async function Home() {
  const header = await getTwistickHeader();
  const page = await getHomePage();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <header className="flex justify-center fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-black/90 border-b">
        <div className="w-full max-w-3xl backdrop-blur-sm text-center p-4 ">
          {header?.title}
        </div>
      </header>
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between gap-60 py-32 px-16 bg-white dark:bg-black sm:items-start">
        <section className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            {page?.heading}
          </h1>
          <h2 className="max-w-xs text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            {page?.subheading}
          </h2>
          <CallToAction
            text={page?.callToActionText}
            email={`mailto:${page?.callToActionEmail}`}
          />
        </section>
        <section className="text-base font-medium">
          {page?.richText && (
            <RichText
              content={page.richText.raw}
              renderers={{
                h2: ({ children }) => {
                  return (
                    <h2 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50 mt-20 mb-4">
                      {children}
                    </h2>
                  );
                },
                h3: ({ children }) => {
                  return (
                    <h3 className="text-xl font-semibold tracking-tight text-black dark:text-zinc-50 mb-4">
                      {children}
                    </h3>
                  );
                },
                p: ({ children }) => {
                  return <p className="my-4">{children}</p>;
                },
                ul: ({ children }) => {
                  return <ul className="pl-4">{children}</ul>;
                },
                li: ({ children }) => {
                  return <li className="list-disc">{children}</li>;
                },
              }}
            />
          )}
          <section className="flex justify-center mt-20">
            <CallToAction
              text={page?.callToActionText}
              email={`mailto:${page?.callToActionEmail}`}
            />
          </section>
        </section>
      </main>
    </div>
  );
}

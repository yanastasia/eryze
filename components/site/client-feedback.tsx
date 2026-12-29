export function ClientFeedback({ attribution, quotes }: {
  attribution: string;
  quotes: readonly string[];
}) {
  return (
    <figure className="rounded-2xl border border-border bg-card p-5 sm:p-8" lang="en">
      <div className="grid gap-5 md:grid-cols-2 md:gap-8">
        {quotes.map((quote) => (
          <blockquote key={quote} className="text-base leading-relaxed text-foreground sm:text-lg">
            <p>“{quote}”</p>
          </blockquote>
        ))}
      </div>
      <figcaption className="mt-5 border-t border-border pt-4 text-sm font-medium text-muted-foreground">
        {attribution}
      </figcaption>
    </figure>
  );
}

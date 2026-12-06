import type { ReactNode } from "react";

export default function InteriorPage({ title, description, backLink, children }: {
  title: string;
  description?: string;
  backLink?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="section interior">
      <div className="shell interior-inner">
        {backLink}
        <header className="interior-heading">
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

import type { ReactNode } from 'react';

export default function Section(props: {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={props.id}
      aria-labelledby={`${props.id}-title`}
      className={props.className ?? 'wrap py-10'}
    >
      <div className="reveal h-full">
        <h2 id={`${props.id}-title`} className="mb-6 text-2xl sm:text-3xl">
          {props.title}
        </h2>
        {props.children}
      </div>
    </section>
  );
}

import React from 'react';

export function SectionContainer({ id, children, className = '' }) {
  return (
    <section
      id={id}
      className={`relative w-full scroll-mt-20 py-24 md:py-32 ${className}`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {children}
      </div>
    </section>
  );
}

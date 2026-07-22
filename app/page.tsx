"use client";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <h1 className="hero-title">
            AI-Native Software Representation
          </h1>
          <p className="hero-subtitle">
            Exploring whether software repositories should be compiled into an
            AI-native semantic intermediate representation — rather than consumed
            as raw source code — for more efficient, scalable, and reliable
            machine reasoning.
          </p>
          <a href="/thesis" className="hero-link">Read the thesis ↓</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>AI-Native Software Representation &mdash; {new Date().getFullYear()}</p>
      </footer>
    </>
  );
}

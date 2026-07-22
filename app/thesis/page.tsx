export default function ThesisPage() {
  return (
    <section className="section" style={{ paddingTop: 120 }}>
      <div className="section-inner">
        <p className="section-label">Research Thesis</p>
        <h2 className="section-title">
          Towards an AI-Native Intermediate Representation for Software Systems
        </h2>

        <p className="section-text">
          Artificial Intelligence has rapidly become capable of generating and
          modifying software. However, despite advances in reasoning models,
          retrieval systems, and agent frameworks, software repositories remain
          represented in essentially the same form they were written for
          humans — as collections of source files.
        </p>

        <p className="section-text">
          Current AI development environments primarily rely on retrieving
          fragments of code from repositories and presenting them directly to
          language models. While this approach has improved software
          generation, it fundamentally treats software as text rather than as
          an executable knowledge structure.
        </p>

        <p className="section-text">
          We argue that this representation is computationally inefficient and
          becomes increasingly inadequate as software systems scale.
        </p>

        <p className="section-text">
          Large repositories contain far more information than implementation
          details. They encode architectural boundaries, dependency
          relationships, execution paths, ownership structures, security
          assumptions, business rules, historical evolution, deployment
          topology, and domain knowledge. These relationships are implicit
          within source code but rarely represented explicitly in forms
          optimized for machine reasoning.
        </p>

        <p className="section-text">
          <strong>This work proposes a shift in perspective.</strong> Rather
          than optimizing retrieval of source code, software repositories
          should first undergo semantic compilation into an AI-Native
          Intermediate Representation (AI-IR). The purpose of AI-IR is not
          execution, but <em>understanding</em>.
        </p>

        <p className="section-text">
          The representation should encode:
        </p>

        <ul className="thesis-list">
          <li>System architecture</li>
          <li>Service interactions</li>
          <li>API contracts</li>
          <li>Data flow</li>
          <li>Control flow</li>
          <li>Dependency graphs</li>
          <li>Domain entities</li>
          <li>Business rules</li>
          <li>Runtime topology</li>
          <li>Security boundaries</li>
          <li>Historical evolution</li>
          <li>Ownership relationships</li>
        </ul>

        <p className="section-text">
          into a structured representation optimized specifically for machine
          cognition. Language models would reason over this compiled semantic
          representation rather than directly consuming source files.
        </p>

        <p className="section-text">
          This approach reframes software understanding as a{" "}
          <strong>compilation problem</strong> rather than a retrieval problem.
        </p>

        <div className="quote-block">
          <p>
            Can software repositories be compiled into an AI-native semantic
            intermediate representation that preserves architectural and
            behavioral understanding while enabling more efficient, scalable,
            and reliable reasoning than direct source-code retrieval?
          </p>
        </div>

        <p className="section-text">
          If such a representation exists, AI systems could demonstrate
          improved architectural understanding, lower token consumption, more
          consistent reasoning, reduced hallucination, better long-context
          performance, faster repository comprehension, and more reliable
          autonomous software engineering — without requiring larger language
          models.
        </p>

        <p className="section-text" style={{ marginTop: 40 }}>
          <strong>Long-Term Vision</strong>
        </p>

        <p className="section-text">
          If programming languages required compiler intermediate
          representations to bridge human-readable code and machine execution,
          it is reasonable to ask whether AI systems require an equivalent
          abstraction between human-written software and machine reasoning.
        </p>

        <p className="section-text">
          Instead of making language models larger, it asks a more fundamental
          systems question: <em>Are we giving AI the wrong representation of
          software?</em>
        </p>

        <p className="section-text">
          If the answer is yes, then the future of AI-assisted software
          engineering may not depend solely on better models, but on better
          representations. That shifts the focus from retrieval to semantics,
          from prompts to program analysis, and from context management to a
          new foundational layer for AI-native software understanding.
        </p>
      </div>
    </section>
  );
}

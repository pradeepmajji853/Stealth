export default function ProblemPage() {
  return (
    <section className="section" style={{ paddingTop: 120 }}>
      <div className="section-inner">
        <p className="section-label">Problem Summary</p>
        <h2 className="section-title">The Representation Problem</h2>

        <p className="section-text">
          Today&apos;s AI coding systems — Cursor, Claude Code, GitHub Copilot,
          OpenHands, and others — fundamentally operate on source code as text.
          Even with improvements such as RAG, repository indexing, vector
          databases, and code graphs, the underlying assumption remains
          unchanged: <strong>the AI consumes raw code and retrieves relevant
          files before reasoning.</strong>
        </p>

        <p className="section-text">
          This approach does not scale to modern software systems containing
          millions of lines of code, hundreds of services, thousands of APIs,
          and years of architectural evolution. As repositories grow, AI
          systems suffer from fragmented understanding, excessive token
          consumption, inconsistent reasoning, hallucinations, and the
          inability to maintain a coherent mental model of an entire software
          system.
        </p>

        <div className="quote-block">
          <p>
            The core limitation is not context length or retrieval quality.
            The limitation is software representation.
          </p>
        </div>

        <p className="section-text">
          Throughout computer science, every major execution system introduced
          an intermediate representation optimized for its consumer. Compilers
          transform high-level languages into LLVM IR. The JVM executes
          bytecode rather than Java source. Browsers execute WebAssembly
          instead of C++. Each representation is specifically designed for
          efficient computation.
        </p>

        <p className="section-text">
          <strong>AI systems currently lack an equivalent abstraction.</strong>{" "}
          Instead of reasoning over a structured semantic representation of
          software, they operate directly on source code and retrieved
          documents. This research explores whether software repositories
          should first be compiled into an AI-native semantic representation
          that preserves architecture, dependencies, execution flow, API
          contracts, business semantics, security relationships, and system
          behavior before any interaction with language models.
        </p>

        <p className="section-text">
          Rather than treating repositories as collections of files, this work
          proposes treating them as <em>computable knowledge systems</em>.
        </p>
      </div>
    </section>
  );
}

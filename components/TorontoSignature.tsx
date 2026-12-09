export default function TorontoSignature({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={compact ? "toronto-signature toronto-compact" : "toronto-signature toronto-signoff"}>
      <svg viewBox={compact ? "180 3 100 160" : "0 0 480 190"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M222 147 228 66M238 66l6 81M232 8v25M228 35l-1 13M237 35l1 13M217 50c9-5 22-5 31 0l-3 10c-8 4-17 4-25 0l-3-10Z"/>
        <path d="M213 51c12 5 27 6 40 0M224 67h17M232 76v65"/>
        <circle className="toronto-signal" cx="233" cy="51" r="19"/>
        {!compact && <>
          <path d="M18 147h19v-29h22v29h17v-48h23v48h15v-31h33v31h17v-61h23v61h16M252 147h18v-41h21v41h14v-70h22v70h18v-27h32v27h18v-46h23v46h37"/>
          <path d="M73 99V86h11v13M174 86V73h5v13M314 77V64M28 159c48-3 81 4 124 0s77-2 113 1 78-4 119-1 56 1 69-1M65 170c44 2 61-2 94 0M285 171c34-3 62 3 90 0"/>
          <path className="toronto-water" d="M182 178c19-2 38 2 57 0"/>
        </>}
      </svg>
      {!compact && <figcaption>made in toronto. always a work in progress.</figcaption>}
    </figure>
  );
}

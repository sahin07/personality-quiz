import JsonLd from "./JsonLd";

/** Questions and answers, with FAQ schema. Use it once on a page. */
export default function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <>
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: items.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }}
      />
      {items.map((item, i) => (
        <details key={item.question} open={i === 0}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </>
  );
}

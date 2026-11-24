// Keep Chinese clauses together when a heading needs a second line.
export function HeadingText({ children }: { children: string }) {
  if (!children.includes('，')) return <>{children}</>

  return <>{children.split(/(?<=，)/u).map((part, index) => (
    <span className="heading-clause" key={index}>{part}</span>
  ))}</>
}

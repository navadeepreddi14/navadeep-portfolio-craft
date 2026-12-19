const groups = [
  ["Backend", "Java · Spring Boot · Servlets · JDBC", "I follow each request from the web layer to the database."],
  ["Data", "MySQL · Python · Power BI", "I use SQL and visual reports to explore orders and customer behaviour."],
  ["Frontend", "React · JavaScript · HTML · CSS", "I turn API responses into forms, status updates and dashboards."],
]

export function SkillsSection() {
  return (
    <section id="skills" className="bg-muted/30 px-5 py-16" aria-labelledby="skills-title">
      <div className="mx-auto max-w-6xl">
        <h2 id="skills-title" className="mb-8 text-3xl font-bold">Tools I use</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {groups.map(([area, tools, use]) => (
            <article key={area} className="rounded-xl border bg-card p-6">
              <h3 className="text-xl font-semibold">{area}</h3>
              <p className="my-4 font-medium">{tools}</p>
              <p className="text-muted-foreground">{use}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

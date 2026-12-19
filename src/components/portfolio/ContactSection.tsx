export function ContactSection() {
  return (
    <section id="contact" className="border-t bg-muted/30 px-5 py-20 text-center" aria-labelledby="contact-title">
      <h2 id="contact-title" className="text-3xl font-semibold">Let’s talk about Java</h2>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
        I’m open to Java backend and full-stack roles in India.
        Reach me on LinkedIn or explore the projects on my GitHub profile.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-4">
        <a className="rounded-lg bg-foreground px-6 py-3 font-medium text-background hover:underline"
          href="https://www.linkedin.com/in/reddi-navadeep-kumar-802945272/">Connect on LinkedIn ↗</a>
        <a className="rounded-lg border bg-card px-6 py-3 font-medium hover:underline"
          href="https://github.com/navadeepreddi14">Explore GitHub ↗</a>
      </div>
    </section>
  )
}

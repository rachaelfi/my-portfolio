import Link from "next/link";
//import { ContactForm } from "@/components/contact-form";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-20">
      <section className="mb-20"> 
        <p className="mb-3 text-sm text-muted">
          Hi, I&apos;m 
        </p>
        <h1 className="mb-4 text-4xl font-bold">
          Rachael Park
        </h1>
        <p className="mb-3 max-w-2xl text-lg leading-relaxed text-fg">
          Computer Science graduate from Utah State University. Passionate about technology and always eager to learn new things.
        </p>

        <p className="max-w-2xl leading-relaxed text-muted">
          Right now I&apos;m working on a recipe app and website as well as a photography site for a business using react, next.js, and tailwind. 
        </p>
      </section>

      {/* ================= LINKS ================= */}
      {/* flex-wrap so they stack instead of overflowing on a phone. */}
      <section className="mb-24 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href="https://github.com/rachaelfi"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <IconBrandGithub size={18} stroke={1.5} />
          GitHub <span aria-hidden="true">↗</span>
        </a>
 
        <a
          href="https://www.linkedin.com/in/rachael-ann-park"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <IconBrandLinkedin size={18} stroke={1.5} />     
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
 
        {/* Internal link: <Link>, same tab, client-side navigation.
            The arrow points right, not up — it's staying on the site. */}
        <Link
          href="/about"
          className="text-sm text-accent transition-opacity hover:opacity-70"
        >
          More about me →
        </Link>
      </section>

      {/* ================= CONTACT ================= */}
      {/* max-w-xl keeps the inputs from stretching absurdly wide.
          A full-width text field on a desktop looks unfinished. */}
      {/* <section className="max-w-xl">
        <h2 className="mb-2 text-2xl font-bold">Get in touch</h2>
        <p className="mb-6 text-sm text-muted">
          Questions, opportunities, or recipe suggestions — all welcome.
        </p>
 
        <ContactForm />
      </section> */}

    </div>
  );
}

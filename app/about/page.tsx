import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description: "Computer science graduate, lifelong learner, motorcyclist.",
};

export default function About() {
  return (       
  <section className="mx-auto max-w-5xl px-5 py-16">
    <h1 className="mb-14 ml-0 text-4xl font-bold md:ml-[38%]">
          About Me
    </h1>
    <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-14">
        {/* LEFT: the photo.
            shrink-0 stops flexbox from squeezing it when the text
            column gets long. */}
        <div className="shrink-0">
          <Image
            src="/me.jpg"
            alt="Rachael Park"
            width={280}
            height={350}
            // priority = load this image first
            priority
            className="rounded-lg border border-border object-cover"
          />
        </div>
 
        <div className="space-y-4 leading-relaxed text-fg">
          <p>
            I graduated from Utah State University with a degree in
            computer science. I am drawn to the problem-solving and creativity of programming, 
            and I love the feeling of building something from nothing. 
            I enjoy learning new technologies and applying them to real-world problems.
          </p>
 
          <p>
            That curiosity and passion don&apos;t switch off when I close my laptop. I
            pick up new hobbies constantly and lately that&apos;s meant
            bodybuilding, long rides on my motorcycle, and as much time
            outdoors as I can get. I like the hobbies that reward showing up
            consistently and that challange me to keep learning and improving.
          </p>
 
          <p>
            Right now I&apos;m looking for work where I can keep building
            things and keep learning from people who know more than I do.
          </p>
        </div>
      </div>
  </section>

  );
}

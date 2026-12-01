import { Engine } from "@/components/Engine";
import { Rail } from "@/components/Rail";
import { Hero } from "@/components/sections/Hero";
import { Origin } from "@/components/sections/Origin";
import { Journey } from "@/components/sections/Journey";
import { Featured } from "@/components/sections/Featured";
import { Craft } from "@/components/sections/Craft";
import { Field } from "@/components/sections/Field";
import { Record } from "@/components/sections/Record";
import { Contact } from "@/components/sections/Contact";

export default function Page() {
  return (
    <>
      <Engine />
      <div className="shell">
        <aside className="margin"><Rail /></aside>
        <main>
          <Hero />
          <Origin />
          <Journey />
          <Featured />
          <Craft />
          <Field />
          <Record />
          <Contact />
        </main>
      </div>
    </>
  );
}

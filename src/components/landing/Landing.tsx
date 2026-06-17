import { Hero } from './Hero';
import { Marquee } from './Marquee';
import { Manifesto } from './Manifesto';
import { Projects } from './Projects';
import { Services } from './Services';
import { Process } from './Process';
import { Testimonial } from './Testimonial';
import { Studio } from './Studio';

export function Landing() {
  return (
    <>
      <Hero />
      <Marquee />
      <Manifesto />
      <Projects />
      <Services />
      <Process />
      <Testimonial />
      <Studio />
    </>
  );
}

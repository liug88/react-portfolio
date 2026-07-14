import aboutImg from "../assets/about.jpg";
import { ABOUT_TEXT } from "../constants";
import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";

const About = () => {
  const [imgRef, imgVisible] = useReveal();
  const [textRef, textVisible] = useReveal();
  const paragraphs = ABOUT_TEXT.split("\n\n");

  return (
    <div className="section-line py-20 md:py-28">
      <SectionHeading lead="A little background" title="About me" />

      <div className="mt-12 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
        <div
          ref={imgRef}
          data-visible={imgVisible}
          className="relative mx-auto w-full max-w-xs md:mx-0"
        >
          {/* A blue frame offset behind the photo — quiet Y2K structure. */}
          <div className="absolute inset-0 -translate-x-3 translate-y-3 rounded-2xl border border-blue/40" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-2xl border border-line">
            <img
              src={aboutImg}
              alt="Gavin Liu"
              width={360}
              height={440}
              loading="lazy"
              decoding="async"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        <div
          ref={textRef}
          data-visible={textVisible}
          className="max-w-prose space-y-5 text-base leading-relaxed text-muted transition-[opacity,transform] delay-100 sm:text-lg"
        >
          {paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;

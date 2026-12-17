import Image from 'next/image';
import {
  FaArrowRight,
  FaCheckCircle,
  FaChevronDown,
  FaHammer,
  FaMapMarkedAlt,
  FaPhoneAlt,
  FaStar,
} from 'react-icons/fa';
import { revealDirection } from '~/lib/utils';
import EstimateRequestForm from './components/EstimateRequestForm';
import FaqSchema from './components/FaqSchema';
import Interlinks from './components/Interlinks';
import LinkedText from './components/LinkedText';
import { cityPageHref } from './components/navigationData';
import ServiceImageGallery from './components/ServiceImageGallery';
import {
  type CarpentrySection,
  faqs,
  finalCta,
  hero,
  otherServices,
  processSection,
  serviceSections,
  trust,
  whyChoose,
} from './content/carpentryContent';
import { resolveInterlink } from './content/interlinks';
import { buildCarpentrySchema } from './schema';
import {
  bbbProfileHref,
  businessPhoneDisplay,
  businessPhoneHref,
  googleRatingValue,
  googleReviewCount,
  googleReviewsHref,
  mainSiteUrl,
  serviceAreaNames,
} from './siteConfig';

const proof = [
  'Free In-Home Estimate',
  'Detailed Written Scope',
  '5-Year Workmanship Warranty*',
  'Painting & Carpentry Under One Team',
];

export default function CustomCarpentryPage() {
  const schema = buildCarpentrySchema(hero.paragraphs[0], hero.image.src);

  return (
    <main id="main" className="bg-white text-[#0c0d0e]">
      <span id="top" />
      <script
        id="carpentry-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
        }}
      />
      <FaqSchema
        id="carpentry-faq-schema"
        faqs={faqs.map(({ q, a }) => ({ q, a }))}
      />

      <HeroSection />
      <TrustSection />
      <ServicesOverview />

      {serviceSections.map((section, index) => (
        <ServiceSection
          key={section.id}
          section={section}
          dark={index % 2 === 1}
          reversed={index % 2 === 1}
        />
      ))}

      <OtherServicesSection />
      <ProcessSection />
      <WhyChooseSection />
      <EstimateAndFaqSection />
      <AreaOfServicesSection />
      <CallBand />
    </main>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0c0d0e] text-white">
      <div className="absolute inset-0">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#0c0d0e] via-[#0c0d0e]/80 to-[#0c0d0e]/25" />
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:min-h-[640px] lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:px-8 lg:py-20">
        <div className="hero-enter">
          <p className="font-display text-xs font-black tracking-[0.18em] text-[#e4ad42] uppercase">
            Custom Carpentry · Sarasota & Manatee County
          </p>
          <h1 className="hero-enter-headline mt-3 max-w-3xl font-heading text-4xl leading-[1.04] font-black text-balance sm:text-5xl lg:text-[3.4rem]">
            {hero.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-black text-[#e4ad42] sm:text-xl">
            {hero.tagline}
          </p>
          {hero.paragraphs.map((paragraph) => (
            <LinkedText
              key={paragraph}
              text={paragraph}
              tone="dark"
              className="mt-4 max-w-2xl text-base leading-7 text-[#f3f3f3]"
            />
          ))}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#estimate"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#d90000] px-6 py-3.5 font-black text-white shadow-[0_18px_35px_rgba(0,0,0,0.42)] transition hover:bg-[#e4ad42] hover:text-[#0c0d0e] sm:w-auto"
            >
              <FaHammer aria-hidden="true" />
              Request Your Free Estimate
            </a>
            <a
              href={businessPhoneHref}
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border-2 border-white px-6 py-3.5 font-black text-white transition hover:border-[#e4ad42] hover:bg-[#e4ad42] hover:text-[#0c0d0e] sm:w-auto"
            >
              <FaPhoneAlt aria-hidden="true" />
              Call {businessPhoneDisplay}
            </a>
          </div>
          <Interlinks labels={hero.interlinks} tone="dark" />
        </div>

        <ul className="hero-enter grid gap-3 self-end lg:self-center">
          {proof.map((point) => (
            <li
              key={point}
              className="flex items-center gap-3 border border-white/15 bg-[#0c0d0e]/75 px-4 py-3 text-sm font-bold backdrop-blur-sm"
            >
              <FaCheckCircle
                aria-hidden="true"
                className="shrink-0 text-[#e4ad42]"
              />
              {point}
            </li>
          ))}
          <li className="text-xs text-[#dddddd]/80">
            *On qualifying services, subject to the written terms.
          </li>
        </ul>
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section className="bg-[#dddddd] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="scroll-reveal">
          <SectionKicker text="Google Reviews & BBB" dark />
          <h2 className="mt-3 font-heading text-3xl leading-tight font-black sm:text-4xl">
            {trust.title}
          </h2>
          {trust.paragraphs.map((paragraph) => (
            <LinkedText
              key={paragraph}
              text={paragraph}
              className="mt-4 text-lg leading-8 text-[#1f2124]"
            />
          ))}
          <Interlinks labels={trust.interlinks} />
        </div>
        <div className="scroll-reveal grid gap-4 sm:grid-cols-2">
          <a
            href={googleReviewsHref}
            target="_blank"
            rel="noreferrer"
            className="hover-lift flex flex-col items-center justify-center gap-2 bg-[#0c0d0e] p-6 text-center text-white"
          >
            <span className="flex gap-1 text-[#e4ad42]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((star) => (
                <FaStar key={star} />
              ))}
            </span>
            <span className="font-heading text-4xl font-black text-[#e4ad42]">
              {googleRatingValue}
            </span>
            <span className="text-sm">
              Google rating from {googleReviewCount} reviews
            </span>
            <span className="mt-2 inline-flex items-center gap-2 text-sm font-black text-[#e4ad42]">
              Read Our Google Reviews
              <FaArrowRight aria-hidden="true" />
            </span>
          </a>
          <a
            href={bbbProfileHref}
            target="_blank"
            rel="noreferrer"
            className="hover-lift flex flex-col items-center justify-center gap-3 bg-white p-6 text-center"
          >
            <Image
              src="/bbb_logo.png"
              alt="Better Business Bureau logo"
              width={96}
              height={96}
              className="h-20 w-20 object-contain"
            />
            <span className="inline-flex items-center gap-2 text-sm font-black text-[#0c0d0e]">
              Visit Our BBB Profile
              <FaArrowRight aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ServicesOverview() {
  return (
    <section
      className="px-4 py-16 sm:px-6 lg:px-8"
      aria-labelledby="services-title"
    >
      <div className="mx-auto max-w-6xl">
        <div className="scroll-reveal mx-auto max-w-3xl text-center">
          <SectionKicker text="What We Build" />
          <h2
            id="services-title"
            className="mt-3 font-heading text-3xl font-black sm:text-4xl"
          >
            Decorative Carpentry, Installed and Finished by One Team
          </h2>
          <div className="mx-auto mt-5 h-1.5 w-2/3 max-w-xl bg-[#e4ad42]" />
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {serviceSections.map((section, index) => (
            <li key={section.id} data-reveal={revealDirection(index)}>
              <a
                href={`#${section.id}`}
                className="group relative block aspect-[4/5] overflow-hidden bg-[#0c0d0e] shadow-[1px_1px_12px_rgba(0,0,0,0.3)]"
              >
                <Image
                  src={section.images[0].src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 220px, (min-width: 768px) 33vw, 50vw"
                  className="object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
                <span className="absolute inset-0 bg-linear-to-t from-[#0c0d0e] via-[#0c0d0e]/30 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className="block font-heading text-base leading-tight font-black text-white sm:text-lg">
                    {section.kicker}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-2 text-xs font-bold text-[#e4ad42]">
                    View details
                    <FaChevronDown aria-hidden="true" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ServiceSection({
  section,
  dark,
  reversed,
}: {
  section: CarpentrySection;
  dark: boolean;
  reversed: boolean;
}) {
  const tone = dark ? 'dark' : 'light';

  return (
    <section
      id={section.id}
      className={`scroll-mt-24 px-4 py-18 sm:px-6 lg:px-8 ${
        dark ? 'bg-[#0c0d0e] text-white' : 'bg-white'
      }`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-start">
        <div className={`scroll-reveal ${reversed ? 'lg:order-2' : ''}`}>
          <SectionKicker text={section.kicker} />
          <h2 className="mt-3 font-heading text-3xl leading-tight font-black sm:text-4xl">
            {section.title}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <LinkedText
              key={paragraph}
              text={paragraph}
              tone={tone}
              className={`mt-5 text-lg leading-8 ${
                dark ? 'text-[#dddddd]' : 'text-[#1f2124]'
              }`}
            />
          ))}
          <a
            href="#estimate"
            className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#d90000] px-6 py-3.5 text-center font-black text-white shadow-[0_12px_24px_rgba(0,0,0,0.25)] transition hover:bg-[#e4ad42] hover:text-[#0c0d0e] sm:w-auto"
          >
            {section.cta}
            <FaArrowRight aria-hidden="true" />
          </a>
          <Interlinks labels={section.interlinks} tone={tone} />
        </div>
        <div className={reversed ? 'lg:order-1' : ''}>
          <ServiceImageGallery images={section.images} />
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  return (
    <section className="bg-[#e4ad42] px-4 py-18 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div className="scroll-reveal">
          <SectionKicker text="Why Homeowners Choose Us" dark />
          <h2 className="mt-3 font-heading text-3xl leading-tight font-black sm:text-4xl lg:text-5xl">
            {whyChoose.title}
          </h2>
          {whyChoose.paragraphs.map((paragraph) => (
            <LinkedText
              key={paragraph}
              text={paragraph}
              className="mt-5 text-lg leading-8 text-[#1f2124]"
            />
          ))}
          <a
            href={`${mainSiteUrl}/about-us`}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#0c0d0e] px-6 py-3.5 font-black text-white transition hover:bg-[#d90000] sm:w-auto"
          >
            {whyChoose.cta}
            <FaArrowRight aria-hidden="true" />
          </a>
          <Interlinks labels={whyChoose.interlinks} />
        </div>
        <figure className="scroll-reveal relative aspect-[4/3] overflow-hidden shadow-[0_24px_55px_rgba(0,0,0,0.3)]">
          <Image
            src={whyChoose.image.src}
            alt={whyChoose.image.alt}
            fill
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover"
          />
        </figure>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="bg-[#1f2124] px-4 py-18 text-[#dddddd] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="scroll-reveal max-w-3xl">
          <SectionKicker text="Process" />
          <h2 className="mt-3 font-heading text-3xl leading-tight font-black text-white sm:text-4xl lg:text-5xl">
            {processSection.title}
          </h2>
          <LinkedText
            text={processSection.closing}
            tone="dark"
            className="mt-5 text-lg leading-8"
          />
        </div>
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {processSection.steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal={revealDirection(index)}
              className="border-t-4 border-[#e4ad42] bg-white p-6 text-[#0c0d0e] shadow-[1px_1px_12px_rgba(0,0,0,0.4)] transition duration-300 hover:-translate-y-2"
            >
              <span className="font-heading text-5xl font-black text-[#e4ad42]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 font-heading text-2xl font-black">
                {step.title}
              </h3>
              <p className="mt-3 leading-7 text-[#1f2124]">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {processSection.images.map((image, index) => (
            <figure
              key={image.src}
              data-reveal={revealDirection(index)}
              className="relative aspect-[4/3] overflow-hidden border border-[#e4ad42]/35"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover"
              />
            </figure>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="#estimate"
            className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#d90000] px-6 py-3.5 font-black text-white transition hover:bg-[#e4ad42] hover:text-[#0c0d0e] sm:w-auto"
          >
            {processSection.cta}
            <FaArrowRight aria-hidden="true" />
          </a>
        </div>
        <Interlinks labels={processSection.interlinks} tone="dark" />
      </div>
    </section>
  );
}

function OtherServicesSection() {
  return (
    <section className="px-4 py-18 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="scroll-reveal text-center">
          <h2 className="font-heading text-3xl font-black sm:text-4xl">
            {otherServices.title}
          </h2>
          <div className="mx-auto mt-5 h-1.5 w-2/3 max-w-xl bg-[#e4ad42]" />
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {otherServices.items.map((item, index) => {
            const href = resolveInterlink(item.label) ?? mainSiteUrl;
            const external = href.startsWith('http');
            return (
              <li key={item.label} data-reveal={revealDirection(index)}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="hover-lift group flex h-full flex-col overflow-hidden bg-[#f3f3f3] shadow-[1px_1px_10px_rgba(0,0,0,0.2)]"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-heading text-xl font-black">
                      {item.label}
                    </span>
                    <span className="mt-2 flex-1 text-sm leading-6 text-[#1f2124]">
                      {item.text}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-black text-[#8a5f17]">
                      Explore {item.label}
                      <FaArrowRight
                        aria-hidden="true"
                        className="transition group-hover:translate-x-1"
                      />
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <LinkedText
            text={otherServices.closing}
            className="max-w-2xl text-lg leading-8 text-[#1f2124]"
          />
          <a
            href={mainSiteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#0c0d0e] px-6 py-3.5 font-black text-white transition hover:bg-[#d90000] sm:w-auto"
          >
            {otherServices.cta}
            <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

// Mirrors the painting home page's #contactus block: estimate form on the
// left, FAQ on the right.
function EstimateAndFaqSection() {
  return (
    <section id="estimate" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.46fr_0.54fr] lg:items-start">
        <div className="scroll-reveal">
          <SectionKicker text="Free Estimate" dark />
          <h2 className="mt-3 font-heading text-3xl leading-tight font-black sm:text-4xl">
            {finalCta.title}
          </h2>
          <LinkedText
            text={finalCta.text}
            className="mt-5 text-lg leading-8 text-[#1f2124]"
          />
          <a
            href={businessPhoneHref}
            className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#d90000] px-6 py-3.5 font-black text-white transition hover:bg-[#e4ad42] hover:text-[#0c0d0e] sm:w-auto"
          >
            <FaPhoneAlt aria-hidden="true" />
            {finalCta.cta} | {businessPhoneDisplay}
          </a>
          <Interlinks labels={finalCta.interlinks} />
          <div className="mt-8 rounded-2xl border-t-4 border-[#e4ad42] bg-[#1f2124] p-6 text-white sm:p-8">
            <h3 className="font-heading text-2xl font-black text-[#e4ad42]">
              Contact Form
            </h3>
            <p className="mt-2 mb-6 text-sm text-[#dddddd]">
              Tell us about your project and we will schedule your free in-home
              estimate.
            </p>
            <EstimateRequestForm />
          </div>
        </div>

        <div
          id="faq"
          className="scroll-mt-24 bg-white p-6 shadow-[1px_1px_10px_rgba(0,0,0,0.18)]"
        >
          <h2 className="font-heading text-4xl font-black">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                name="carpentry-faq"
                className="group overflow-hidden rounded-xl border border-[#0c0d0e]/12 bg-[#f7f7f7] transition open:border-[#e4ad42] open:bg-white open:shadow-[0_14px_28px_rgba(0,0,0,0.08)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-heading text-base font-black transition hover:bg-[#0c0d0e] hover:text-[#e4ad42] [&::-webkit-details-marker]:hidden">
                  <h3>{faq.q}</h3>
                  <FaChevronDown
                    aria-hidden="true"
                    className="shrink-0 text-[#8a5f17] transition group-open:rotate-180"
                  />
                </summary>
                <div className="border-t border-[#0c0d0e]/10 px-5 py-4">
                  <p className="leading-7 text-[#1f2124]">{faq.a}</p>
                  <Interlinks labels={faq.interlinks} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AreaOfServicesSection() {
  return (
    <section className="bg-[#dddddd] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-heading text-4xl font-black">
          Area Of Services
        </h2>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {serviceAreaNames.map((area) => {
            const href = cityPageHref[area];
            const className =
              'inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold shadow-sm';
            return (
              <li key={area}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={`${className} transition hover:bg-[#e4ad42]`}
                  >
                    <FaMapMarkedAlt aria-hidden="true" />
                    {area}
                  </a>
                ) : (
                  <span className={className}>
                    <FaMapMarkedAlt aria-hidden="true" />
                    {area}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function CallBand() {
  return (
    <section className="bg-[#d39620] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="font-heading text-2xl font-black sm:text-3xl">
          Get Expert Carpentry Services from Gold Lion Painting Inc
        </h2>
        <a
          href={businessPhoneHref}
          className="inline-flex w-full shrink-0 justify-center rounded-lg bg-[#0c0d0e] px-5 py-4 text-center font-bold text-white uppercase shadow-[0_0_10px_rgba(0,0,0,0.45)] transition hover:bg-[#a97a36] sm:w-auto sm:px-6"
        >
          Give Us A Call! {businessPhoneDisplay}
        </a>
      </div>
    </section>
  );
}

function SectionKicker({
  text,
  dark = false,
}: {
  text: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`font-display text-sm font-black tracking-[0.16em] uppercase ${
        dark ? 'text-[#0c0d0e]' : 'text-[#e4ad42]'
      }`}
    >
      {text}
    </p>
  );
}

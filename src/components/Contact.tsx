import { FormEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

interface FormValues {
  fullName: string;
  businessEmail: string;
  companyName: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  businessEmail: '',
  companyName: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedDemo, setSubmittedDemo] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!data.businessEmail.trim()) {
      next.businessEmail = 'Please enter your business email.';
    } else if (!EMAIL_PATTERN.test(data.businessEmail.trim())) {
      next.businessEmail = 'Please enter a valid email address.';
    }
    if (!data.companyName.trim()) next.companyName = 'Please enter your company name.';
    if (!data.subject.trim()) next.subject = 'Please enter a subject for your inquiry.';
    if (!data.message.trim() || data.message.trim().length < 12) {
      next.message = 'Please share a brief message (at least 12 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (submittedDemo) setSubmittedDemo(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedDemo(true);
      setValues(INITIAL_VALUES);
    }, 650);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-white py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-text-reveal text-[0.8125rem] font-medium text-[#F96501]">
            Contact Synapitory
          </p>
          <h2 className="section-text-reveal mt-2.5 display-section text-[#08165A]">
            Let&apos;s Build a More Informed Supply Chain.
          </h2>
          <p className="section-text-reveal mt-4 text-[0.98rem] leading-[1.68] text-[#4A5064]">
            Tell us about your supplier visibility goals or request a walkthrough. Reach our team
            through either regional office below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 lg:items-start">
          {/* Left: Regional Office Cards & Common Email Card */}
          <div className="contact-reveal space-y-4 lg:col-span-5">
            {[COMPANY_INFO.sriLanka, COMPANY_INFO.usa].map((office) => (
              <div
                key={office.label}
                className="rounded-2xl bg-[#F2F2F2] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ECEEF2]"
              >
                <p className="text-[0.75rem] font-medium text-[#F96501]">{office.label}</p>
                <h3 className="mt-1.5 font-[var(--font-display)] text-[1.1rem] font-medium text-[#08165A]">
                  {office.entity}
                </h3>

                <div className="mt-4 space-y-2.5 text-[0.875rem] text-[#4A5064]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#08165A]/60" aria-hidden="true" />
                    <span>
                      {office.addressLine1}, {office.addressLine2}
                    </span>
                  </p>
                  <p>
                    <a
                      href={office.phoneHref}
                      className="inline-flex items-center gap-2.5 font-medium tabular-nums text-[#08165A] transition-colors hover:text-[#F96501]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#08165A]/60" aria-hidden="true" />
                      <span>{office.phone}</span>
                    </a>
                  </p>
                </div>
              </div>
            ))}

            <div className="rounded-2xl bg-[#F2F2F2] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ECEEF2]">
              <p className="text-[0.75rem] font-medium text-[#F96501]">Email Inquiries</p>
              <a
                href={COMPANY_INFO.emailHref}
                className="mt-2 inline-flex items-center gap-2.5 font-[var(--font-display)] text-[1.05rem] font-medium text-[#08165A] transition-colors hover:text-[#F96501]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#08165A]/60" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Right: Soft Neutral Rounded Inquiry Form Panel */}
          <div className="contact-reveal lg:col-span-7">
            <div className="rounded-2xl bg-[#F2F2F2] p-6 sm:p-8 lg:p-9">
              <div className="mb-5">
                <h3 className="font-[var(--font-display)] text-[1.15rem] font-medium text-[#08165A]">
                  Request a Demo
                </h3>
              </div>

              {submittedDemo && (
                <div
                  role="status"
                  className="mb-5 flex items-start gap-3 rounded-xl bg-white p-4 text-[0.875rem] text-[#08165A]"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#F96501] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Demo validation complete.</p>
                    <p className="mt-0.5 text-[0.83rem] text-[#4A5064]">
                      No backend mail server is connected on this landing page. Call our Colombo or
                      Dallas office directly for live inquiries.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="mb-1 block text-[0.8rem] font-medium text-[#08165A]"
                    >
                      Full Name <span className="text-[#F96501]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      type="text"
                      value={values.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[0.9375rem] text-[#08165A] placeholder:text-[#8E94A6] focus:border-[#08165A] focus:outline-none ${
                        errors.fullName ? 'border-[#F96501]' : 'border-transparent'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[0.76rem] text-[#D85200]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1 block text-[0.8rem] font-medium text-[#08165A]"
                    >
                      Business Email <span className="text-[#F96501]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.businessEmail}
                      onChange={(e) => handleChange('businessEmail', e.target.value)}
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errors.businessEmail)}
                      className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[0.9375rem] text-[#08165A] placeholder:text-[#8E94A6] focus:border-[#08165A] focus:outline-none ${
                        errors.businessEmail ? 'border-[#F96501]' : 'border-transparent'
                      }`}
                    />
                    {errors.businessEmail && (
                      <p className="mt-1 text-[0.76rem] text-[#D85200]">{errors.businessEmail}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="mb-1 block text-[0.8rem] font-medium text-[#08165A]"
                    >
                      Company Name <span className="text-[#F96501]">*</span>
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={values.companyName}
                      onChange={(e) => handleChange('companyName', e.target.value)}
                      placeholder="Organization name"
                      aria-invalid={Boolean(errors.companyName)}
                      className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[0.9375rem] text-[#08165A] placeholder:text-[#8E94A6] focus:border-[#08165A] focus:outline-none ${
                        errors.companyName ? 'border-[#F96501]' : 'border-transparent'
                      }`}
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-[0.76rem] text-[#D85200]">{errors.companyName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1 block text-[0.8rem] font-medium text-[#08165A]"
                    >
                      Subject <span className="text-[#F96501]">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="Platform walkthrough"
                      aria-invalid={Boolean(errors.subject)}
                      className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[0.9375rem] text-[#08165A] placeholder:text-[#8E94A6] focus:border-[#08165A] focus:outline-none ${
                        errors.subject ? 'border-[#F96501]' : 'border-transparent'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-[0.76rem] text-[#D85200]">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1 block text-[0.8rem] font-medium text-[#08165A]"
                  >
                    Message <span className="text-[#F96501]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share a brief overview of your supplier network priorities..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-[0.9375rem] text-[#08165A] placeholder:text-[#8E94A6] focus:border-[#08165A] focus:outline-none ${
                      errors.message ? 'border-[#F96501]' : 'border-transparent'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-[0.76rem] text-[#D85200]">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-full bg-[#F96501] px-7 py-3.5 text-[0.9375rem] font-medium text-white transition-colors duration-200 hover:bg-[#e05900] disabled:opacity-65 whitespace-nowrap shrink-0"
                  >
                    <span>{submitting ? 'Validating inquiry…' : 'Submit Inquiry'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

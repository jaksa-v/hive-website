import { type FormEvent, useState } from "react";
import { FormInput } from "./FormInput";

export const ContactForm: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionFailed, setSubmissionFailed] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = new URLSearchParams();
    new FormData(e.currentTarget).forEach((value, name) => {
      if (typeof value === "string") body.append(name, value);
    });
    setIsSubmitting(true);
    setSubmissionFailed(false);

    try {
      const response = await fetch("/contact-form.html", {
        method: "POST",
        body,
      });
      if (!response.ok) throw new Error("Contact form submission failed");
      setIsSubmitted(true);
    } catch {
      setSubmissionFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="w-full max-w-[620px] px-[18px] md:px-0 py-8 md:py-12">
      <div data-spotlight className="hive-card hive-beam rounded-[28px] p-5 sm:p-7 md:p-9 overflow-hidden">
        {isSubmitted ? (
          <div className="w-full text-center py-10">
            <span className="hive-eyebrow mb-4">HIVE</span>
            <h1 className="hive-heading text-white text-[38px] md:text-[48px] font-semibold leading-none mb-5">
              Hvala Vam!
            </h1>
            <p className="hive-muted text-base md:text-lg leading-7">
              Vaša poruka je uspešno poslata. Kontaktiraćemo Vas uskoro!
            </p>
          </div>
        ) : (
          <>
            <div className="w-full">
              <span className="hive-eyebrow mb-4">KONTAKT</span>
              <h1 className="hive-heading text-white text-[38px] md:text-[50px] font-semibold leading-none">
                Kontaktirajte nas!
              </h1>
              <p className="hive-muted mt-5 text-base leading-7 max-w-[520px]">
                Zdravo! Unesite Vaše informacije i kategorije ili aktivnosti za koje ste zainteresovani.
              </p>
            </div>

            <form method="POST" action="/contact-form.html" onSubmit={submit} className="mt-8 w-full text-base leading-snug">
              <input type="hidden" name="form-name" value="hive-contact" />
              <label hidden>
                Ostavite ovo polje prazno
                <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
              <div className="w-full space-y-3.5">
                <FormInput
                  icon="https://cdn.builder.io/api/v1/image/assets/726deaa1fcc84d7f9722de30ef6f2b4e/882550ed05f793a76abdaee5de9f9178b008d82df37653e81a7d488160d08eac"
                  placeholder="Ime/Naziv firme *"
                  name="name"
                  required
                />
                <FormInput
                  icon="https://cdn.builder.io/api/v1/image/assets/726deaa1fcc84d7f9722de30ef6f2b4e/0bc1ea54608363a9b1b1aa94d0ba1c1ed3ca653e6245ddd977f4bc95cd048f0e"
                  placeholder="Email Adresa *"
                  type="email"
                  name="email"
                  required
                />
                <FormInput
                  icon="https://cdn.builder.io/api/v1/image/assets/726deaa1fcc84d7f9722de30ef6f2b4e/2f1198c9512998f3d7532573b501fd1751f99e9485bae5ea245d679be650b4ee"
                  placeholder="Broj telefona *"
                  type="tel"
                  name="mobile"
                  required
                />

                <label className="group relative flex items-start bg-white/[0.045] rounded-2xl border border-white/10 transition-all duration-200 focus-within:border-[#02C9BF]/45 focus-within:ring-4 focus-within:ring-[#02C9BF]/[0.06]">
                  <span className="absolute left-5 top-4 text-white/45" aria-hidden="true">✦</span>
                  <textarea
                    name="message"
                    id="message"
                    placeholder="Poruka *"
                    required
                    rows={5}
                    className="w-full p-4 pl-12 text-white bg-transparent rounded-2xl placeholder:text-white/35 focus:outline-none resize-y min-h-[130px]"
                  />
                </label>
              </div>

              <div className="mt-5">
                <button
                  className="hive-btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={isSubmitting}
                >
                  <span>{isSubmitting ? "Slanje..." : "Kontaktiraj nas!"}</span>
                  {!isSubmitting && <span aria-hidden="true">↗</span>}
                </button>
              </div>
              {submissionFailed && (
                <p role="alert" className="hive-muted mt-4">
                  Slanje nije uspjelo. Pokušajte ponovo ili nam pišite na{" "}
                  <a className="underline" href="mailto:office@hiveagency.me">office@hiveagency.me</a>.
                </p>
              )}
            </form>
          </>
        )}
      </div>
    </section>
  );
};

export default ContactForm;

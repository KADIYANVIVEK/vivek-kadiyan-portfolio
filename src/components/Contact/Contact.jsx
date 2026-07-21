import { contactInfo } from "../../data/contactData";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-[#030712] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}

        <div className="mb-14 text-center">

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400 sm:text-sm">
            Contact
          </p>

          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Let's Work Together
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            Have a project in mind or looking for a Frontend Developer?
            Feel free to get in touch.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">

          <div className="space-y-5">
            {contactInfo.map((item) => (
              <ContactInfo key={item.id} item={item} />
            ))}
          </div>

          <ContactForm />

        </div>

      </div>
    </section>
  );
};

export default Contact;
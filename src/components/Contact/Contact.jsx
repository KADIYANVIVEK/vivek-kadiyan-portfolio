import { contactInfo } from "../../data/contactData";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-[#030712] py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <p className="text-blue-400 font-semibold uppercase tracking-widest">
            Contact
          </p>

          <h2 className="mt-3 text-4xl font-bold text-white">
            Let's Work Together
          </h2>

          <p className="mt-4 text-gray-400">
            Have a project in mind or looking for a Frontend Developer?
            Feel free to get in touch.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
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
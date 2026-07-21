const ContactInfo = ({ item }) => {
  const Icon = item.icon;

  return (
    <a
      href={item.link}
      target={item.link.startsWith("http") ? "_blank" : "_self"}
      rel="noreferrer"
      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0B1220] p-4 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10 sm:p-5"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 sm:h-14 sm:w-14">
        <Icon className="text-xl sm:text-2xl" />
      </div>

      <div className="min-w-0">
        <p className="text-sm text-gray-400">
          {item.title}
        </p>

        <h4 className="break-all text-sm font-medium text-white sm:text-base">
          {item.value}
        </h4>
      </div>
    </a>
  );
};

export default ContactInfo;
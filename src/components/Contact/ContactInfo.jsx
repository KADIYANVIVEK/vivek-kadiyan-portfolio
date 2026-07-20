const ContactInfo = ({ item }) => {
  const Icon = item.icon;

  return (
    <a
      href={item.link}
      target={item.link.startsWith("http") ? "_blank" : "_self"}
      rel="noreferrer"
      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0B1220] p-5 transition duration-300 hover:border-blue-500 hover:-translate-y-1"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
        <Icon className="text-2xl" />
      </div>

      <div>
        <p className="text-sm text-gray-400">
          {item.title}
        </p>

        <h4 className="text-white font-medium">
          {item.value}
        </h4>
      </div>
    </a>
  );
};

export default ContactInfo;
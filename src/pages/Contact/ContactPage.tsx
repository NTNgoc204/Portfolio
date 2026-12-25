import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import EmailLink from "../../components/EmailLink";
import { profileData } from "../../data/profile";
import { fadeUp, stagger } from "../../utils/motion";

const { email, phone, location } = profileData.contact;

const details = [
  { label: "Email", value: email, icon: FiMail },
  { label: "Phone", value: phone, icon: FiPhone },
  { label: "Location", value: location, icon: FiMapPin },
];

function ContactPage() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 lg:py-20">
      <motion.h1 variants={fadeUp} className="page-title">
        Contact
      </motion.h1>
      <motion.p variants={fadeUp} className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        If you are hiring a front-end developer, I would be glad to hear from you.
      </motion.p>

      <motion.dl variants={fadeUp} className="mt-10 divide-y divide-line rounded-2xl border border-line bg-white px-4 sm:px-8">
        {details.map((item) => (
          <div key={item.label} className="group flex items-center gap-3 py-5 sm:gap-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-tint text-accent transition duration-300 group-hover:-rotate-6 group-hover:scale-110">
              <item.icon size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <dt className="text-sm text-muted">{item.label}</dt>
              <dd className="wrap-anywhere text-[0.9375rem] font-medium sm:text-lg">
                {item.value === email ? (
                  <EmailLink email={email} className="block py-1 transition-colors hover:text-accent" />
                ) : (
                  <span className="block py-1">{item.value}</span>
                )}
              </dd>
            </div>
          </div>
        ))}
      </motion.dl>

      <motion.h2 variants={fadeUp} className="section-title mt-12">
        Find me online
      </motion.h2>
      <motion.div variants={fadeUp} className="mt-4 flex flex-wrap gap-3">
        {profileData.socialLinks.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <social.icon size={18} aria-hidden="true" />
            {social.label}
          </a>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default ContactPage;

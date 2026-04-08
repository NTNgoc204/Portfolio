import { motion } from "framer-motion";
import { FiMapPin, FiPhone } from "react-icons/fi";
import { MdOutlineEmail } from "react-icons/md";
import { profileData } from "../../data/profile";

function ContactPage() {
  return (
    <div className="bg-slate-950 py-20">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-16 text-center"
        >
          <h1 className="mb-5 text-5xl font-bold sm:text-6xl">
            <span className="bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Contact
            </span>
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-slate-400">
            Want to collaborate or just chat about code? Drop me a message.
          </p>
        </motion.div>

        <div className="space-y-8">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-8"
          >
            <h2 className="mb-6 text-2xl font-bold text-white">Find Me Here</h2>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-linear-to-r from-blue-600 to-purple-600">
                  <MdOutlineEmail size={22} className="text-white" />
                </div>
                <div>
                  <p className="mb-1 text-sm text-slate-400">Email</p>
                  <p className="font-medium text-white">{profileData.contact.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-linear-to-r from-purple-600 to-pink-600">
                  <FiPhone size={20} className="text-white" />
                </div>
                <div>
                  <p className="mb-1 text-sm text-slate-400">Phone</p>
                  <p className="font-medium text-white">{profileData.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-linear-to-r from-orange-600 to-red-600">
                  <FiMapPin size={20} className="text-white" />
                </div>
                <div>
                  <p className="mb-1 text-sm text-slate-400">Location</p>
                  <p className="font-medium text-white">{profileData.contact.location}</p>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-8"
          >
            <h2 className="mb-6 text-2xl font-bold text-white">Let&apos;s Connect</h2>
            <div className="flex flex-wrap gap-4">
              {profileData.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-14 w-14 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-300 transition hover:border-slate-600 hover:bg-slate-700 hover:text-white"
                  aria-label={social.label}
                  title={social.label}
                >
                  <social.icon size={22} />
                </a>
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;

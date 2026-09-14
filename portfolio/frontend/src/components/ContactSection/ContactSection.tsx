import { motion } from "motion/react";
import { Mail, Send } from "lucide-react";
import { RESUME_DATA } from "../../lib/data";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 max-w-7xl mx-auto transition-colors duration-500">
      <motion.div whileHover={{ scale: 1.02, boxShadow: "0 0 15px rgba(6, 182, 212, 0.6), inset 0 0 0 1px rgba(6, 182, 212, 0.6)" }} transition={{ type: "spring", stiffness: 400, damping: 25 }} className="grid md:grid-cols-2 gap-16 p-8 md:p-12 rounded-[3rem] glass-panel transition-all duration-500">
        <div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl md:text-5xl font-bold tracking-tight text-black dark:text-zinc-100 mb-6 transition-colors duration-500">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-indigo-500 dark:from-cyan-400 dark:to-indigo-400">Connect</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-zinc-600 dark:text-zinc-400 mb-12 max-w-md text-lg transition-colors duration-500">
            Currently open for new opportunities and exciting collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </motion.p>
          
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="space-y-6">
            <a href={`mailto:${RESUME_DATA.email}`} className="flex items-center gap-4 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors group">
              <div className="w-12 h-12 rounded-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center group-hover:border-zinc-400 dark:group-hover:border-zinc-600 transition-colors duration-500">
                <Mail className="w-5 h-5 text-zinc-500 dark:text-zinc-400 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors" />
              </div>
              {RESUME_DATA.email}
            </a>
            <div className="flex items-center gap-4 text-zinc-700 dark:text-zinc-300 transition-colors duration-500">
              <div className="w-12 h-12 rounded-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center transition-colors duration-500">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              Available for Work
            </div>
          </motion.div>
        </div>
        
        <motion.form initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="space-y-6 bg-zinc-50 dark:bg-zinc-950/50 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800/50 transition-colors duration-500">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400 transition-colors duration-500">Your Name</label>
            <input type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-black dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors duration-500" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400 transition-colors duration-500">Your Email</label>
            <input type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-black dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors duration-500" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400 transition-colors duration-500">Message</label>
            <textarea rows={4} placeholder="How can I help you?" className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-black dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors duration-500 resize-none" />
          </div>
          <button type="button" className="w-full py-4 rounded-xl bg-black dark:bg-zinc-100 text-white dark:text-black font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 dark:hover:bg-zinc-300 transition-colors duration-500">
            Send Message <Send className="w-4 h-4" />
          </button>
        </motion.form>
      </motion.div>
    </section>
  );
}
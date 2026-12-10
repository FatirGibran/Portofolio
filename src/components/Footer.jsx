import React, { memo, useEffect, useState } from 'react';
import { ArrowUpRight, Mail, MessageSquare, Send } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const STORAGE_KEY = 'fatir_guestbook_comments_v1';

const INITIAL_COMMENTS = [
  {
    id: 'init-1',
    name: 'Raka Pratama',
    message: 'Suka sama transisi section dan PCB tech stack hub-nya, bersih dan responsif.',
    date: 'Hari ini',
  },
  {
    id: 'init-2',
    name: 'Nadia Putri',
    message: 'Dokumentasi project dan tampilan dark emerald-nya enak dibaca di mobile maupun desktop.',
    date: 'Kemarin',
  },
];

function Footer() {
  const { t, lang, playSound } = usePortfolio();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [comments, setComments] = useState(() => {
    if (typeof window === 'undefined') return INITIAL_COMMENTS;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fall back to initial comments if localStorage is unavailable
    }
    return INITIAL_COMMENTS;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // Ignore storage quota errors
    }
  }, [comments]);

  const socialLinks = [
    { label: 'GitHub', sub: '@FatirGibran', href: 'https://github.com/FatirGibran' },
    { label: 'LinkedIn', sub: 'in/FatirGibran', href: 'https://www.linkedin.com/in/FatirGibran' },
    { label: 'Email', sub: 'fatirgibrann@gmail.com', href: 'mailto:fatirgibrann@gmail.com' },
    { label: 'Instagram', sub: '@spicytir', href: 'https://instagram.com/spicytir' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMsg = message.trim();
    if (!cleanName || !cleanMsg) return;

    const newEntry = {
      id: `c-${Date.now()}`,
      name: cleanName,
      message: cleanMsg,
      date: lang === 'en' ? 'Just now' : 'Baru saja',
    };

    setComments((prev) => [newEntry, ...prev]);
    setName('');
    setMessage('');
    setStatusMsg(lang === 'en' ? 'Comment added.' : 'Komentar berhasil dikirim.');
    if (playSound) playSound('tab');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  return (
    <footer
      id="kontak"
      className="pt-20 pb-12 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto border-t border-slate-200/70 dark:border-[#18332B]"
    >
      {/* Direct Contact Channels */}
      <div className="mb-20 scroll-reveal">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400 mb-2">
              05 / {lang === 'en' ? 'CONTACT' : 'KONTAK'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight">
              {lang === 'en' ? (
                <>
                  Get in <span className="text-teal-600 dark:text-teal-400">Touch.</span>
                </>
              ) : (
                <>
                  Terhubung <span className="text-teal-600 dark:text-teal-400">Langsung.</span>
                </>
              )}
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            {t.footer.pitch}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group p-4 rounded-2xl bg-white/80 dark:bg-[#0B1714] border border-slate-200/80 dark:border-[#18332B] hover:border-teal-500/60 dark:hover:border-teal-400/60 transition-all duration-200 flex items-center justify-between gap-3 min-h-[64px]"
            >
              <div className="min-w-0">
                <span className="block text-sm font-space font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors">
                  {link.label}
                </span>
                <span className="block text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                  {link.sub}
                </span>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform flex-shrink-0"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Interactive Guestbook: Buka percakapan. */}
      <div className="pt-14 border-t border-slate-200/70 dark:border-[#18332B] mb-16 scroll-reveal">
        <div className="mb-8">
          <h3 className="text-2xl sm:text-3xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight">
            {lang === 'en' ? (
              <>
                Start a <span className="text-teal-600 dark:text-teal-400">conversation.</span>
              </>
            ) : (
              <>
                Buka <span className="text-teal-600 dark:text-teal-400">percakapan.</span>
              </>
            )}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            {lang === 'en'
              ? 'Leave a short note, feedback, or question below.'
              : 'Tinggalkan catatan singkat, masukan, atau sapaan di bawah ini.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Comment Form (Tulis Komentar) */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 rounded-2xl p-6 bg-white/80 dark:bg-[#0B1714] border border-slate-200/80 dark:border-[#18332B] space-y-4"
          >
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'Write a Comment' : 'Tulis Komentar'}</span>
            </div>

            <div>
              <label
                htmlFor="guestbook-name"
                className="block text-xs font-mono text-slate-600 dark:text-slate-300 mb-1.5"
              >
                {lang === 'en' ? 'Name' : 'Nama'}
              </label>
              <input
                id="guestbook-name"
                type="text"
                required
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'en' ? 'Your name' : 'Nama Anda'}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#050C0A] border border-slate-200 dark:border-[#18332B] focus:border-teal-500 dark:focus:border-teal-400 outline-none text-sm text-slate-900 dark:text-white min-h-[44px]"
              />
            </div>

            <div>
              <label
                htmlFor="guestbook-message"
                className="block text-xs font-mono text-slate-600 dark:text-slate-300 mb-1.5"
              >
                {lang === 'en' ? 'Message' : 'Pesan'}
              </label>
              <textarea
                id="guestbook-message"
                required
                rows={3}
                maxLength={280}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={lang === 'en' ? 'Write your message...' : 'Tulis komentar atau masukan Anda...'}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#050C0A] border border-slate-200 dark:border-[#18332B] focus:border-teal-500 dark:focus:border-teal-400 outline-none text-sm text-slate-900 dark:text-white resize-none"
              />
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 dark:bg-teal-400 dark:hover:bg-teal-300 text-white dark:text-[#050C0A] font-space font-bold text-sm transition-colors min-h-[44px]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'en' ? 'Send' : 'Kirim Komentar'}</span>
              </button>

              {statusMsg && (
                <span className="text-xs font-mono text-teal-600 dark:text-teal-400" role="status">
                  {statusMsg}
                </span>
              )}
            </div>
          </form>

          {/* Right: Comment Feed (Komentar) */}
          <div className="lg:col-span-7 rounded-2xl p-6 bg-white/80 dark:bg-[#0B1714] border border-slate-200/80 dark:border-[#18332B]">
            <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-200/70 dark:border-[#18332B]">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {lang === 'en' ? 'Comments' : 'Komentar'}
              </span>
              <span className="text-xs font-mono text-teal-600 dark:text-teal-400">
                {comments.length} {lang === 'en' ? 'notes' : 'catatan'}
              </span>
            </div>

            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {comments.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-slate-50/80 dark:bg-[#050C0A] border border-slate-200/70 dark:border-[#18332B]"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-sm font-space font-bold text-slate-900 dark:text-white">
                      {item.name}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                      {item.date}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Bottom Copyright Bar */}
      <div className="pt-8 border-t border-slate-200/70 dark:border-[#18332B] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
        <div>
          &copy; {new Date().getFullYear()} Fatir Gibran. Informatics Engineering · Telkom University Purwokerto.
        </div>
        <a
          href="mailto:fatirgibrann@gmail.com"
          className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors min-h-[36px]"
        >
          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
          <span>fatirgibrann@gmail.com</span>
        </a>
      </div>
    </footer>
  );
}

export default memo(Footer);

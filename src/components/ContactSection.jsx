import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Send, ArrowRight } from 'lucide-react';

export default function ContactSection({ t }) {
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState(null);

  const email = 'ohrimenkom04@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setNotice(null);

    try {
      const formData = new FormData(form);
      const payload = {
        access_key: '86e47748-0153-4fc1-b4a7-9922e3a808be',
        subject: 'New Message from OM. Portfolio',
        from_name: 'OM. Portfolio',
        name: formData.get('name'),
        email: formData.get('email'),
        replyto: formData.get('email'),
        message: formData.get('message'),
      };

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setNotice({ type: 'success', text: t.contact.success });
        form.reset();
      } else {
        setNotice({ type: 'error', text: data.message || t.contact.errorNetwork });
      }
    } catch {
      setNotice({ type: 'error', text: t.contact.errorNetwork });
    } finally {
      setSending(false);
      setTimeout(() => setNotice(null), 7000);
    }
  };

  return (
    <section id="contact" className="section-block contact-section">
      <div className="site-wrap">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="contact-header">
            <h2 className="page-title">{t.contact.title}</h2>
            <p className="page-subtitle">{t.contact.subtitle}</p>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <span className="contact-group-label">{t.contact.emailLabel}</span>
              <div className="email-box">
                <span className="email-val">{email}</span>
                <button
                  type="button"
                  className={`copy-btn ${copied ? 'copied' : ''}`}
                  onClick={handleCopy}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? t.contact.copied : t.contact.copy}</span>
                </button>
              </div>

              <span className="contact-group-label" style={{ marginTop: '24px' }}>
                {t.contact.telegramLabel}
              </span>
              <div className="email-box">
                <span className="email-val">@orjjjor</span>
                <a
                  href="https://t.me/orjjjor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="copy-btn"
                >
                  <Send size={14} />
                  <span>{t.contact.open}</span>
                </a>
              </div>
            </div>

            <div className="contact-form-side">
              <form className="form-wrap" onSubmit={handleSubmit}>
                <div className="field-group">
                  <label htmlFor="nameInput">{t.contact.nameLabel}</label>
                  <input
                    type="text"
                    id="nameInput"
                    name="name"
                    placeholder={t.contact.namePlaceholder}
                    required
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="emailInput">{t.contact.emailInputLabel}</label>
                  <input
                    type="email"
                    id="emailInput"
                    name="email"
                    placeholder="name@example.com"
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="msgInput">{t.contact.msgLabel}</label>
                  <textarea
                    id="msgInput"
                    name="message"
                    rows={4}
                    placeholder={t.contact.msgPlaceholder}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-send" disabled={sending}>
                  <span>{sending ? t.contact.sending : t.contact.sendBtn}</span>
                  {!sending && <ArrowRight size={17} className="btn-arrow-icon" />}
                </button>

                {notice && (
                  <div
                    className={`submit-notice ${
                      notice.type === 'success' ? 'is-success' : 'is-error'
                    }`}
                  >
                    {notice.text}
                  </div>
                )}
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Send, ArrowRight } from 'lucide-react';

export default function ContactSection({ t }) {
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState(null);

  const email = 'ohrimenkom04@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setNotice(null);

    try {
      const formData = new FormData(form);
      const payload = {
        access_key: '86e47748-0153-4fc1-b4a7-9922e3a808be',
        subject: 'New Message from OM. Portfolio',
        from_name: 'OM. Portfolio',
        name: formData.get('name'),
        email: formData.get('email'),
        replyto: formData.get('email'),
        message: formData.get('message'),
      };

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setNotice({ type: 'success', text: t.contact.success });
        form.reset();
      } else {
        setNotice({ type: 'error', text: data.message || t.contact.errorNetwork });
      }
    } catch {
      setNotice({ type: 'error', text: t.contact.errorNetwork });
    } finally {
      setSending(false);
      setTimeout(() => setNotice(null), 7000);
    }
  };

  return (
    <section id="contact" className="section-block contact-section">
      <div className="site-wrap">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="contact-header">
            <h2 className="page-title">{t.contact.title}</h2>
            <p className="page-subtitle">{t.contact.subtitle}</p>
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <span className="contact-group-label">{t.contact.emailLabel}</span>
              <div className="email-box">
                <span className="email-val">{email}</span>
                <button
                  type="button"
                  className={`copy-btn ${copied ? 'copied' : ''}`}
                  onClick={handleCopy}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? t.contact.copied : t.contact.copy}</span>
                </button>
              </div>

              <span className="contact-group-label" style={{ marginTop: '24px' }}>
                {t.contact.telegramLabel}
              </span>
              <div className="email-box">
                <span className="email-val">@orjjjor</span>
                <a
                  href="https://t.me/orjjjor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="copy-btn"
                >
                  <Send size={14} />
                  <span>{t.contact.open}</span>
                </a>
              </div>
            </div>

            <div className="contact-form-side">
              <form className="form-wrap" onSubmit={handleSubmit}>
                <div className="field-group">
                  <label htmlFor="nameInput">{t.contact.nameLabel}</label>
                  <input
                    type="text"
                    id="nameInput"
                    name="name"
                    placeholder={t.contact.namePlaceholder}
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="emailInput">{t.contact.emailInputLabel}</label>
                  <input
                    type="email"
                    id="emailInput"
                    name="email"
                    placeholder="name@example.com"
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="msgInput">{t.contact.msgLabel}</label>
                  <textarea
                    id="msgInput"
                    name="message"
                    rows={4}
                    placeholder={t.contact.msgPlaceholder}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-send" disabled={sending}>
                  <span>{sending ? t.contact.sending : t.contact.sendBtn}</span>
                  {!sending && <ArrowRight size={17} className="btn-arrow-icon" />}
                </button>

                {notice && (
                  <div
                    className={`submit-notice ${
                      notice.type === 'success' ? 'is-success' : 'is-error'
                    }`}
                  >
                    {notice.text}
                  </div>
                )}
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

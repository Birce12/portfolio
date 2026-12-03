import { profile } from '../content/profile';
import { useLang } from '../i18n';
import ContactForm from './ContactForm';
import Icon from './Icon';
import SocialLinks from './SocialLinks';

export default function Contact() {
  const { t, l } = useLang();
  const row = 'flex items-center gap-3 break-all';

  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap py-10">
      <div className="reveal grid gap-10 rounded-[20px] bg-linear-to-br from-[#065f46] to-[#0b3b30] p-6 text-white shadow-card sm:p-10 lg:grid-cols-2">
        <div>
          <p className="font-mono text-sm text-[#a7f3d0]">{t('sections.contact')}</p>
          <h2 id="contact-title" className="mt-2 text-3xl sm:text-4xl">
            {t('contact.headline')}
          </h2>
          <ul className="mt-8 space-y-4">
            <li className={row}>
              <Icon name="mail" />
              <a className="hover:underline" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li className={row}>
              <Icon name="phone" />
              <a className="hover:underline" href={`tel:${profile.phone.replaceAll(' ', '')}`}>
                {profile.phone}
              </a>
            </li>
            <li className={row}>
              <Icon name="pin" />
              {l(profile.location)}
            </li>
          </ul>
          <div className="dark mt-8">
            <SocialLinks />
          </div>
        </div>
        <div className="rounded-2xl bg-card p-6 text-ink">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

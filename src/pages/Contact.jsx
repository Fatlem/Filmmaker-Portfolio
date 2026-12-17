import { site } from '../content/site.js';
import ContactForm from '../components/ContactForm.jsx';
import { Email, Social } from '../components/ContactLinks.jsx';
import PageTitle from '../components/PageTitle.jsx';
import Ph from '../components/Ph.jsx';
import Still from '../components/Still.jsx';

export default function Contact() {
  return (
    <div className="wrap contact">
      <PageTitle note={<>Let’s build<br />a film together</>}>Contact</PageTitle>
      <div className="contact-cols">
        <div className="contact-pic">
          <Still src={site.contact.image} alt={site.contact.imageAlt} eager sizes="(max-width: 820px) 100vw, 48vw" reveal />
          <dl>
            <div><dt>Email</dt><dd><Email /></dd></div>
            {site.socials.map((s) => <div key={s.label}><dt>{s.label}</dt><dd><Social s={s} /></dd></div>)}
            <div><dt>Location</dt><dd><Ph>{site.contact.location}</Ph></dd></div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}

import ContactCard from './Templates/Contact/ContactCard';
import ContactForm from './Templates/Contact/ContactForm';

interface ContactData {
  imageUrl: string;
  title: string;
  position: string;
  content: string;
  phone: string;
  email: string;
}

interface ContactContentProps {
  contact: ContactData;
}

const ContactContent = ({ contact }: ContactContentProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center md:mt-0 mt-6">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <p className="text-customRed uppercase text-sm font-light text-center">contact</p>
          <h1 className="text-5xl font-extrabold text-customText">Contact With Me</h1>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center align-middle gap-6 pb-6 lg:px-20 mb:px-4">
          <ContactCard contact={contact} />
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default ContactContent;

import { Icon } from '@iconify/react/dist/iconify.js';
import { strapiImage } from '@/lib/strapi/strapiImage';

interface ContactCardProps {
  contact: {
    imageUrl: string;
    title: string;
    position: string;
    content: string;
    phone: string;
    email: string;
  };
}

const ContactCard = ({ contact }: ContactCardProps) => {
  return (
    <div className="rounded-lg p-6 shadow-lg shadow-neutral-700 md:w-2/5 w-full">
      <div className="mb-6 items-center flex justify-center">
        <img
          src={strapiImage(contact.imageUrl)}
          alt="Profile"
          className="w-full rounded-md"
        />
      </div>
      <h3 className="text-2xl font-bold text-white mb-2">{contact.title}</h3>
      <p className="text-gray-400">{contact.position}</p>
      <div
        className="text-gray-400 my-4"
        dangerouslySetInnerHTML={{ __html: contact.content }}
      />
      <div className="text-gray-400">
        <p className="mb-2">Phone: <span className="text-customText">+ {contact.phone}</span></p>
        <p>Email: <span className="text-customText">{contact.email}</span></p>
      </div>
      <div className="flex items-center justify-start space-x-4 mt-6">
        <div className="w-16 h-16 rounded-md flex justify-center items-center shadow-lg shadow-zinc-900">
          <Icon icon="tabler:brand-facebook" className="text-3xl text-indigo-100" />
        </div>
        <div className="w-16 h-16 rounded-md flex justify-center items-center shadow-lg shadow-zinc-900">
          <Icon icon="mdi:instagram" className="text-3xl text-indigo-100" />
        </div>
        <div className="w-16 h-16 rounded-md flex justify-center items-center shadow-lg shadow-zinc-900">
          <Icon icon="lucide:linkedin" className="text-3xl text-indigo-100" />
        </div>
      </div>
    </div>
  );
};

export default ContactCard;

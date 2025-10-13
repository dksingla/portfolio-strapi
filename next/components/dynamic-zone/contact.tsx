'use client';

import { Icon } from '@iconify/react/dist/iconify.js';
import Image from 'next/image';
import { useState } from 'react';

import { strapiImage } from '@/lib/strapi/strapiImage';

interface ContactProps {
  title?: string;
  position?: string;
  phone?: string;
  email?: string;
  content?: string;
  contactImage?: {
    url: string;
    alternativeText?: string;
  };
  social?: {
    id: number;
    icon: string;
    link: string;
  }[];
  [key: string]: any; // Allow any props from Strapi
}

interface FormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

// ContactCard Component
const ContactCard = ({ contact }: { contact: ContactProps }) => {
  return (
    <div className="rounded-lg p-6 shadow-lg shadow-neutral-700 md:w-2/5 w-full">
      <div className="mb-6 items-center flex justify-center">
        <Image
          src={strapiImage(
            contact.contactImage?.url || '/placeholder-contact.jpg'
          )}
          alt={contact.contactImage?.alternativeText || 'Contact Profile'}
          className="w-full rounded-md"
          height={400}
          width={400}
        />
      </div>
      <h3 className="text-2xl font-bold text-white mb-2">
        {contact.title || 'Contact Person'}
      </h3>
      <p className="text-gray-400">{contact.position || 'Position'}</p>
      <div
        className="text-gray-400 my-4"
        dangerouslySetInnerHTML={{ __html: contact.content || '' }}
      />
      <div className="text-gray-400">
        <p className="mb-2">
          Phone:{' '}
          <span className="text-customText">+ {contact.phone || 'N/A'}</span>
        </p>
        <p>
          Email:{' '}
          <span className="text-customText">{contact.email || 'N/A'}</span>
        </p>
      </div>
      <div className="flex items-center justify-start space-x-4 mt-6">
        {contact.social?.map((social) => (
          <div
            className="w-16 h-16 rounded-md flex justify-center items-center shadow-lg shadow-zinc-900"
            key={social.id}
            onClick={() => window.open(social.link, '_blank')}
          >
            <Icon
              icon={social.icon}
              className="text-3xl text-indigo-100 cursor-pointer"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

// ContactForm Component
const ContactForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<string>('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending message...');

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact-forms`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            data: {
              name: formData.name,
              phone: formData.phone,
              email: formData.email,
              subject: formData.subject,
              message: formData.message,
            },
          }),
        }
      );

      if (response.ok) {
        setStatus('Message sent successfully!');
        setFormData({
          name: '',
          phone: '',
          email: '',
          subject: '',
          message: '',
        });
      } else {
        const errorData = await response.json();
        console.error('Error response from server:', errorData);
        setStatus('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('An error occurred. Please try again.');
    }
  };

  return (
    <div className="rounded-lg p-6 shadow-lg shadow-neutral-700 md:w-3/5 w-full py-20">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <h4 className="text-xs text-gray-400 font-medium pb-2">
              Your Name
            </h4>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 rounded bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-customRed"
            />
          </div>
          <div>
            <h4 className="text-xs text-gray-400 font-medium pb-2">
              Phone Number
            </h4>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 rounded bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-customRed"
            />
          </div>
        </div>
        <div className="mb-4">
          <h4 className="text-xs text-gray-400 font-medium pb-2">Email</h4>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-customRed"
          />
        </div>
        <div className="mb-4">
          <h4 className="text-xs text-gray-400 font-medium pb-2">Subject</h4>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full p-3 rounded bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-customRed"
          />
        </div>
        <div className="mb-4">
          <h4 className="text-xs text-gray-400 font-medium pb-2">
            Your Message
          </h4>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-3 rounded bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-customRed"
            rows={5}
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full p-3 text-customRed rounded-md hover:-translate-y-1 transition-transform duration-500 flex justify-center items-center gap-2 shadow-lg shadow-neutral-900"
        >
          Send Message{' '}
          <span>
            <Icon icon="majesticons:arrow-right-line" />
          </span>
        </button>
      </form>

      {status && <p className="mt-4 text-white">{status}</p>}
    </div>
  );
};

// Main Contact Component
const Contact: React.FC<ContactProps> = (props) => {
  return (
    <div className="min-h-screen flex items-center justify-center md:mt-0 mt-6 py-40">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <p className="text-customRed uppercase text-sm font-light text-center">
            contact
          </p>
          <h1 className="text-5xl font-extrabold text-customText">
            Contact With Me
          </h1>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center align-middle gap-6 pb-6 lg:px-20 mb:px-4">
          <ContactCard contact={props} />
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export { Contact };
export default Contact;

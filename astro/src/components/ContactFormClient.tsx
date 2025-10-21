'use client';

import { Icon } from '@iconify/react';
import { useState } from 'react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';

interface FormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormClientProps {
  apiUrl: string;
}

// Client-side ContactForm Component
export const ContactFormClient = ({ apiUrl }: ContactFormClientProps) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const { executeRecaptcha } = useGoogleReCaptcha();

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

    if (!executeRecaptcha) {
      setStatus('reCAPTCHA not ready. Please try again.');
      return;
    }

    setIsSubmitting(true);
    setStatus('Verifying...');

    try {
      // Execute reCAPTCHA and get token
      const token = await executeRecaptcha('contact_form_submit');

      // Verify reCAPTCHA token
      const recaptchaResponse = await fetch('/api/recaptchaSubmit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token }),
      });

      const recaptchaData = await recaptchaResponse.json();

      if (!recaptchaData.success) {
        setStatus('reCAPTCHA verification failed. Please try again.');
        setIsSubmitting(false);
        return;
      }

      setStatus('Sending message...');

      // Submit form to Strapi
      const response = await fetch(`${apiUrl}/api/contact-forms`, {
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
      });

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
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-lg p-6 shadow-lg shadow-neutral-700 md:w-3/5 w-full py-10">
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
              required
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
            required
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
            required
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
            required
          ></textarea>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full p-3 text-customRed rounded-md hover:-translate-y-1 transition-transform duration-500 flex justify-center items-center gap-2 shadow-lg shadow-neutral-900 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
          {!isSubmitting && (
            <span>
              <Icon icon="majesticons:arrow-right-line" />
            </span>
          )}
        </button>
      </form>

      {status && <p className="mt-4 text-white">{status}</p>}
    </div>
  );
};

import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'your_service_id', // replace with your EmailJS service ID
        'your_template_id', // replace with your EmailJS template ID
        form.current,
        'your_public_key' // replace with your EmailJS public key
      )
      .then(
        (result) => {
          console.log(result.text);
          alert('Message sent successfully!');
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
          alert('Failed to send message, try again.');
        }
      );
  };

  return (
    <div className="p-6 md:p-12 bg-gray-50 min-h-screen">
      <h2 className="text-3xl  mb-8 text-center ">Contact Us Now</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Form */}
        <form ref={form} onSubmit={sendEmail} className="bg-white shadow-lg rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Your Name</label>
            <input type="text" name="user_name" required className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:customBrown" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Your Email</label>
            <input type="email" name="user_email" required className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:customBrown" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Message</label>
            <textarea name="message" rows="5" required className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:customBrown"></textarea>
          </div>
          <button type="submit" className="bg-customBrown hover:bg-customBrown text-white font-semibold py-2 px-4 rounded w-full transition-all duration-300">
            Send Message
          </button>
        </form>

        {/* Google Map */}
        <div className="rounded-lg overflow-hidden shadow-lg">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24183.303046576795!2d-74.0060154!3d40.7127281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ1LjgiTiA3NMKwMDAnMTguMSJX!5e0!3m2!1sen!2sus!4v1618321454920!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ minHeight: '400px', border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;

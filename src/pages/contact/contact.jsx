import React from "react";

const contactSections = [
  {
    title: "Contact Info",
    email: "learplatform@gmail.com",
    whatsapp: "+91 0178675645",
    phone: "+91 092398920",
  },
  {
    title: "Consultation",
    email: "consult@gmail.com",
    whatsapp: "+91 0178675645",
    phone: "+91 092398920",
  },
  {
    title: "Career Guidance",
    email: "career@gmail.com",
    whatsapp: "+91 0178675645",
    phone: "+91 092398920",
  },
];

const Contact = () => {
  return (
    <div className="flex flex-col items-center bg-green-50">
      
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold p-10 text-blue-950 tracking-wide">
        CONTACT US
      </h1>

      {/* Contact Cards */}
      <div className="w-full max-w-6xl px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {contactSections.map((section, index) => (
          <div
            key={index}
            className="bg-blue-100 rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-1 transition duration-300 "
          >
            <h2 className="mb-6 font-bold tracking-wide text-xl text-blue-950 italic mb-6">
              {section.title.toUpperCase()}
            </h2>

            <p className="mb-3 italic break-words">
              Email: {section.email}
            </p>
            <p className="mb-3 italic">
              WhatsApp: {section.whatsapp}
            </p>
            <p className="mb-3 italic">
              Phone: {section.phone}
            </p>
          </div>
        ))}
      </div>

      {/* Map Section */}
      <div className="w-full max-w-6xl px-6 mt-16 mb-20">
        <h2 className="text-3xl md:text-2xl font-bold p-10 text-blue-950 tracking-wide flex justify-center">
          OUR LOCATION
        </h2>

        <div className="rounded-2xl overflow-hidden shadow-lg">
          <iframe
            title="Google Map Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.867485566144!2d76.93663731478378!3d8.524139193887377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bbb805d1c0df%3A0x1f0d8c2a8b2ddb3!2sTechnopark%20Trivandrum!5e0!3m2!1sen!2sin!4v1691500000000!5m2!1sen!2sin"
            width="100%"
            height="400"
            loading="lazy"
            className="border-0"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
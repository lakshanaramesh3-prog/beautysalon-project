const services = [
  { name: 'Haircut & Styling', description: 'A fresh cut and style to make you look your best.' },
  { name: 'Manicure & Pedicure', description: 'Perfectly polished nails for a touch of elegance.' },
  { name: 'Facial Treatments', description: 'Rejuvenate your skin with our custom facial treatments.' },
  { name: 'Makeup Artistry', description: 'Get ready for any occasion with our professional makeup services.' },
];

const Services = () => (
  <section className="py-20 px-4">
    <div className="container mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service) => (
          <div key={service.name} className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
            <p className="text-gray-700">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;

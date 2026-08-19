export default function Services() {
  const services = [
    { title: 'Web Development', description: 'Custom websites and applications' },
    { title: 'Mobile Apps', description: 'iOS and Android development' },
    { title: 'Consulting', description: 'Expert advice and strategy' },
    { title: 'Support', description: '24/7 technical support' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Our Services</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-blue-600 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
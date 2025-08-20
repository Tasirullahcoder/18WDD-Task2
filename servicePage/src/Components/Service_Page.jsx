import React from "react";
import servicesData from "../Components/Data";
export default function Services() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6 md:px-12 lg:px-24">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">My Services</h2>
        <p className="text-gray-600 mt-2">
          Here are the professional services I offer to help grow your business.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {servicesData.map((service, index) => (
          <div
            key={index}
            className="bg-white shadow-md hover:shadow-xl rounded-2xl p-6 text-center transition-transform transform hover:-translate-y-2"
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800">
              {service.title}
            </h3>
            <p className="text-gray-600 mt-2">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

import React, { useState } from "react";

function EditableText({ value, onChange, className }) {
  return (
    <div
      contentEditable
      suppressContentEditableWarning
      className={className + " outline-none cursor-text"}
      onBlur={(e) => onChange(e.target.innerText)}
    >
      {value}
    </div>
  );
}

export default function BookkeepingSite() {
  const [isPreview, setIsPreview] = useState(true);

  const [theme, setTheme] = useState({
    hero: {
      image: "/default-hero.jpg",
      punchline: "Stress-Free Bookkeeping for Your Business",
      cta: "Get Started Today",
    },
    description: {
      text: "We help small businesses manage their finances with clarity and confidence. From invoices to payroll, we’ve got you covered.",
    },
    contact: {
      phone: "123-456-7890",
      email: "info@bookkeeping.com",
      address: "123 Main St, Springfield, USA",
    },
    footer: {
      formText: "Subscribe to our newsletter for bookkeeping tips",
    },
    pricing: [
      { name: "Basic Plan", description: "Perfect for freelancers", price: "$99/mo" },
      { name: "Pro Plan", description: "For growing businesses", price: "$199/mo" },
    ],
  });

  const updateField = (section, key, value) => {
    setTheme((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
  };

  const updatePricing = (index, key, value) => {
    setTheme((prev) => {
      const newPricing = [...prev.pricing];
      newPricing[index][key] = value;
      return { ...prev, pricing: newPricing };
    });
  };

  const handleImageUpload = (e, section, key) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      updateField(section, key, reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Toggle preview mode */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setIsPreview(!isPreview)}
          className="px-4 py-2 rounded bg-blue-600 text-white shadow"
        >
          {isPreview ? "Switch to Live Mode" : "Switch to Preview Mode"}
        </button>
      </div>

      {/* Hero Section */}
      <section className="bg-gray-900 text-white flex flex-col justify-center items-center text-center py-20 px-6">
        <div className="mb-6">
          <img
            src={theme.hero.image}
            alt="Hero"
            className="w-32 h-32 rounded-full object-cover mx-auto"
          />
          {isPreview && (
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "hero", "image")}
              className="mt-2 text-sm text-gray-300"
            />
          )}
        </div>

        {isPreview ? (
          <EditableText
            value={theme.hero.punchline}
            onChange={(val) => updateField("hero", "punchline", val)}
            className="text-4xl sm:text-5xl font-extrabold mb-6 max-w-3xl"
          />
        ) : (
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 max-w-3xl">
            {theme.hero.punchline}
          </h1>
        )}

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-500">
          {theme.hero.cta}
        </button>
      </section>

      {/* Description Section */}
      <section className="bg-white text-gray-800 py-20 px-6 text-center">
        {isPreview ? (
          <EditableText
            value={theme.description.text}
            onChange={(val) => updateField("description", "text", val)}
            className="text-lg max-w-2xl mx-auto"
          />
        ) : (
          <p className="text-lg max-w-2xl mx-auto">{theme.description.text}</p>
        )}
      </section>

      {/* Pricing Section */}
      <section className="bg-white py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Pricing</h2>
        <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {theme.pricing.map((plan, index) => (
            <div key={index} className="bg-gray-100 shadow rounded-lg p-6 text-center">
              {isPreview ? (
                <EditableText
                  value={plan.name}
                  onChange={(val) => updatePricing(index, "name", val)}
                  className="text-xl font-semibold mb-2"
                />
              ) : (
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              )}

              {isPreview ? (
                <EditableText
                  value={plan.description}
                  onChange={(val) => updatePricing(index, "description", val)}
                  className="text-md mb-4"
                />
              ) : (
                <p className="text-md mb-4">{plan.description}</p>
              )}

              {isPreview ? (
                <EditableText
                  value={plan.price}
                  onChange={(val) => updatePricing(index, "price", val)}
                  className="text-2xl font-bold text-blue-600"
                />
              ) : (
                <p className="text-2xl font-bold text-blue-600">{plan.price}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-100 py-20 px-6">
        <div className="max-w-4xl mx-auto grid sm:grid-cols-3 gap-8 text-center">
          {["phone", "email", "address"].map((field) => (
            <div key={field} className="bg-white shadow rounded-lg p-6">
              {isPreview ? (
                <EditableText
                  value={theme.contact[field]}
                  onChange={(val) => updateField("contact", field, val)}
                  className="text-md text-gray-700"
                />
              ) : (
                <p className="text-md text-gray-700">{theme.contact[field]}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-gray-900 text-white py-12 px-6 mt-auto">
        <div className="max-w-2xl mx-auto text-center">
          {isPreview ? (
            <EditableText
              value={theme.footer.formText}
              onChange={(val) => updateField("footer", "formText", val)}
              className="text-md mb-6 block"
            />
          ) : (
            <p className="text-md mb-6">{theme.footer.formText}</p>
          )}

          <form className="flex justify-center space-x-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 border rounded w-64 text-black"
              disabled={isPreview}
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
              disabled={isPreview}
            >
              Subscribe
            </button>
          </form>
        </div>
      </footer>

      {/* Debug JSON Preview */}
      <pre className="mt-6 text-left bg-gray-200 p-4 rounded w-full max-w-4xl mx-auto overflow-x-auto text-sm">
        {JSON.stringify(theme, null, 2)}
      </pre>
    </div>
  );
}

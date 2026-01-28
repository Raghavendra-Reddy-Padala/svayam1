import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Users } from "lucide-react";

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    guests: "",
    eventType: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Format the WhatsApp Message
    const message = `*New Website Enquiry* %0A
---------------------------%0A
*Name:* ${formData.name}%0A
*Phone:* ${formData.phone}%0A
*Email:* ${formData.email}%0A
*Event Type:* ${formData.eventType || "Not Specified"}%0A
*Date:* ${formData.date || "Not Specified"}%0A
*Guests:* ${formData.guests || "Not Specified"}%0A
---------------------------%0A
*Message:* ${formData.message || "No additional details"}%0A`;

    
    const whatsappUrl = `https://wa.me/919666504111?text=${message}`;

    window.open(whatsappUrl, "_blank");
  };

  // Reusable Input Helper
  const FormInput = ({ label, type, name, value, placeholder, icon: Icon }: any) => (
    <div className="space-y-2">
      <label className="text-xs uppercase tracking-widest text-muted-foreground font-bold font-body">
        {label}
      </label>
      <div className="relative">
        <input
          type={type}
          name={name}
          value={value}
          onChange={handleChange}
          required
          placeholder={placeholder}
          className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-gold transition-colors bg-transparent font-body text-secondary placeholder:text-gray-300"
        />
        {Icon && (
          <Icon className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/50 pointer-events-none" />
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-white p-8 md:p-12 shadow-2xl border-t-4 border-gold relative">
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-secondary text-cream px-6 py-2 text-xs font-bold tracking-widest uppercase">
        Enquiry Form
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 mt-4">
        {/* Name */}
        <FormInput 
          label="Full Name" 
          type="text" 
          name="name" 
          value={formData.name} 
          placeholder="Ex. John Doe" 
        />

        {/* Email & Phone */}
        <div className="grid sm:grid-cols-2 gap-8">
          <FormInput 
            label="Email Address" 
            type="email" 
            name="email" 
            value={formData.email} 
            placeholder="john@example.com" 
          />
          <FormInput 
            label="Phone Number" 
            type="tel" 
            name="phone" 
            value={formData.phone} 
            placeholder="+91 99999 99999" 
          />
        </div>

        {/* Date & Guests */}
        <div className="grid sm:grid-cols-2 gap-8">
          <FormInput 
            label="Preferred Date" 
            type="date" 
            name="date" 
            value={formData.date} 
            icon={Calendar} 
          />
          <FormInput 
            label="Guests" 
            type="number" 
            name="guests" 
            value={formData.guests} 
            placeholder="Ex. 50" 
            icon={Users} 
          />
        </div>

        {/* Event Type */}
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-muted-foreground font-bold font-body">
            Event Type
          </label>
          <select
            name="eventType"
            value={formData.eventType}
            onChange={handleChange}
            className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-gold transition-colors bg-transparent font-body text-secondary"
          >
            <option value="">Select an Option</option>
            <option value="wedding">Royal Wedding</option>
            <option value="corporate">Corporate Event</option>
            <option value="birthday">Birthday Celebration</option>
            <option value="stay">Luxury Stay</option>
            <option value="dining">Private Dining</option>
          </select>
        </div>

        {/* Message */}
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-muted-foreground font-bold font-body">
            Additional Requests
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Any specific requirements or questions..."
            rows={3}
            className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-gold transition-colors bg-transparent font-body text-secondary resize-none placeholder:text-gray-300"
          />
        </div>

        {/* Submit Button */}
        <Button 
          type="submit" 
          className="w-full bg-secondary text-white hover:bg-secondary/90 rounded-none h-14 uppercase tracking-widest font-bold text-sm mt-4"
        >
          Send to WhatsApp
        </Button>
      </form>
    </div>
  );
};

export default EnquiryForm;
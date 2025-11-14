import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import maldivesImage from "@/assets/maldives.png";
import baliImage from "@/assets/bali.png";
import newyorkImage from "@/assets/newyork.png";
import santoriniImage from "@/assets/santorini.png";
import seoulImage from "@/assets/seoul.png";

type Page = "register" | "blog" | "calculator" | "confirmation";

interface FormData {
  name: string;
  email: string;
  phone: string;
  pin: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  pin?: string;
}

interface TravelOption {
  id: string;
  label: string;
  price: number;
  category: string;
}

const Index = () => {
  const [currentPage, setCurrentPage] = useState<Page>("register");
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    pin: "",
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [selectedOptions, setSelectedOptions] = useState<Set<string>>(new Set());

  const travelOptions: TravelOption[] = [
    // Travel Options
    { id: "economy-flight", label: "Economy Flight", price: 500, category: "Travel" },
    { id: "business-flight", label: "Business Class Flight", price: 1500, category: "Travel" },
    { id: "first-class", label: "First Class Flight", price: 3000, category: "Travel" },
    { id: "private-jet", label: "Private Jet", price: 10000, category: "Travel" },
    
    // Accommodation
    { id: "hostel", label: "Hostel Stay", price: 50, category: "Accommodation" },
    { id: "hotel", label: "3-Star Hotel", price: 150, category: "Accommodation" },
    { id: "luxury-hotel", label: "5-Star Luxury Hotel", price: 400, category: "Accommodation" },
    { id: "villa", label: "Private Villa", price: 800, category: "Accommodation" },
    
    // Food Packages
    { id: "street-food", label: "Street Food Tour", price: 100, category: "Food" },
    { id: "local-dining", label: "Local Restaurant Package", price: 250, category: "Food" },
    { id: "fine-dining", label: "Fine Dining Experience", price: 500, category: "Food" },
    { id: "private-chef", label: "Private Chef Services", price: 1000, category: "Food" },
    
    // Activities
    { id: "city-tour", label: "City Walking Tour", price: 75, category: "Activities" },
    { id: "adventure", label: "Adventure Sports Package", price: 300, category: "Activities" },
    { id: "spa", label: "Spa & Wellness Package", price: 400, category: "Activities" },
    { id: "cultural", label: "Cultural Immersion Experience", price: 350, category: "Activities" },
  ];

  const validateForm = (): boolean => {
    const errors: FormErrors = {};
    
    if (!formData.name.trim()) {
      errors.name = "Name is required";
    }
    
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      errors.email = "Please enter a valid email address";
    }
    
    if (!formData.phone.match(/^\d{10}$/)) {
      errors.phone = "Phone number must be exactly 10 digits";
    }
    
    if (!formData.pin.match(/^\d{6}$/)) {
      errors.pin = "PIN must be exactly 6 digits";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setModalMessage("Registration successful! Welcome aboard.");
      setShowModal(true);
      setTimeout(() => {
        setShowModal(false);
        setCurrentPage("blog");
      }, 2000);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const toggleOption = (optionId: string) => {
    setSelectedOptions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(optionId)) {
        newSet.delete(optionId);
      } else {
        newSet.add(optionId);
      }
      return newSet;
    });
  };

  const calculateTotal = (): number => {
    return Array.from(selectedOptions).reduce((total, optionId) => {
      const option = travelOptions.find(opt => opt.id === optionId);
      return total + (option?.price || 0);
    }, 0);
  };

  const handleConfirmBooking = () => {
    setModalMessage(`Your trip has been confirmed! Total: $${calculateTotal()}`);
    setShowModal(true);
    setTimeout(() => {
      setShowModal(false);
      setCurrentPage("confirmation");
    }, 2500);
  };

  const destinations = [
    {
      id: "maldives",
      name: "Maldives",
      image: maldivesImage,
      description: "Escape to paradise with overwater bungalows, crystal-clear turquoise waters, and pristine white sand beaches. The Maldives offers unparalleled luxury and tranquility in the heart of the Indian Ocean.",
    },
    {
      id: "bali",
      name: "Bali",
      image: baliImage,
      description: "Discover the Island of the Gods, where ancient temples meet tropical beaches. Experience vibrant culture, lush rice terraces, and world-class surfing in this Indonesian paradise.",
    },
    {
      id: "newyork",
      name: "New York City",
      image: newyorkImage,
      description: "The city that never sleeps welcomes you with iconic skylines, world-class museums, Broadway shows, and endless culinary adventures. Experience the energy of Manhattan and beyond.",
    },
    {
      id: "santorini",
      name: "Santorini",
      image: santoriniImage,
      description: "Marvel at stunning sunsets over white-washed buildings and blue-domed churches. This Greek island gem offers romantic vistas, volcanic beaches, and unforgettable Mediterranean charm.",
    },
    {
      id: "seoul",
      name: "Seoul",
      image: seoulImage,
      description: "Immerse yourself in a vibrant blend of ancient palaces and futuristic technology. Seoul captivates with neon-lit streets, K-pop culture, incredible cuisine, and rich history.",
    },
  ];

  const groupedOptions = travelOptions.reduce((acc, option) => {
    if (!acc[option.category]) {
      acc[option.category] = [];
    }
    acc[option.category].push(option);
    return acc;
  }, {} as Record<string, TravelOption[]>);

  return (
    <>
      {/* Custom Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full mx-4 shadow-glow animate-fade-in">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full gradient-tropical flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Success!</h3>
              <p className="text-muted-foreground">{modalMessage}</p>
            </div>
          </div>
        </div>
      )}

      {/* Page 1: Registration */}
      {currentPage === "register" && (
        <div className="min-h-screen flex items-center justify-center p-4 gradient-tropical animate-fade-in">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                WanderWave
              </h1>
              <p className="text-white/90 text-lg">Begin your journey today</p>
            </div>
            
            <form onSubmit={handleSubmitRegistration} className="bg-card rounded-2xl p-8 shadow-2xl">
              <h2 className="text-2xl font-bold text-foreground mb-6">Create Account</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-foreground">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="mt-1"
                    placeholder="John Doe"
                  />
                  {formErrors.name && (
                    <p className="text-destructive text-sm mt-1">{formErrors.name}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="email" className="text-foreground">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="mt-1"
                    placeholder="john@example.com"
                  />
                  {formErrors.email && (
                    <p className="text-destructive text-sm mt-1">{formErrors.email}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="phone" className="text-foreground">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="mt-1"
                    placeholder="1234567890"
                    maxLength={10}
                  />
                  {formErrors.phone && (
                    <p className="text-destructive text-sm mt-1">{formErrors.phone}</p>
                  )}
                  <p className="text-muted-foreground text-xs mt-1">10 digits required</p>
                </div>
                
                <div>
                  <Label htmlFor="pin" className="text-foreground">PIN Code</Label>
                  <Input
                    id="pin"
                    type="text"
                    value={formData.pin}
                    onChange={(e) => handleInputChange("pin", e.target.value)}
                    className="mt-1"
                    placeholder="123456"
                    maxLength={6}
                  />
                  {formErrors.pin && (
                    <p className="text-destructive text-sm mt-1">{formErrors.pin}</p>
                  )}
                  <p className="text-muted-foreground text-xs mt-1">6 digits required</p>
                </div>
              </div>
              
              <Button type="submit" className="w-full mt-6 gradient-tropical text-white font-semibold py-6">
                Start Exploring
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Page 2: Travel Blog */}
      {currentPage === "blog" && (
        <div className="min-h-screen bg-background animate-fade-in">
          {/* Sticky Navigation */}
          <nav className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border shadow-lg">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between h-16">
                <h1 className="text-2xl font-bold gradient-tropical bg-clip-text text-transparent">
                  WanderWave
                </h1>
                <div className="flex gap-4 overflow-x-auto">
                  {destinations.map((dest) => (
                    <a
                      key={dest.id}
                      href={`#${dest.id}`}
                      className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth whitespace-nowrap"
                    >
                      {dest.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Destination Sections */}
          <div className="space-y-0">
            {destinations.map((dest, index) => (
              <section
                key={dest.id}
                id={dest.id}
                className="min-h-screen relative flex items-center"
                style={{
                  backgroundImage: `url(${dest.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundAttachment: "fixed",
                }}
              >
                <div className="absolute inset-0 gradient-overlay" />
                <div className="container mx-auto px-4 relative z-10 py-20">
                  <div className="max-w-2xl">
                    <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
                      {dest.name}
                    </h2>
                    <p className="text-xl text-white/90 leading-relaxed animate-fade-in">
                      {dest.description}
                    </p>
                  </div>
                </div>
              </section>
            ))}
          </div>

          {/* Next Page Button */}
          <div className="bg-card py-16 text-center">
            <div className="container mx-auto px-4">
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Ready to plan your perfect trip?
              </h3>
              <p className="text-muted-foreground mb-8">
                Customize your itinerary with our interactive planner
              </p>
              <Button
                onClick={() => setCurrentPage("calculator")}
                size="lg"
                className="gradient-tropical text-white px-8 py-6 text-lg font-semibold shadow-glow"
              >
                Plan Your Trip
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Page 3: Price Calculator */}
      {currentPage === "calculator" && (
        <div className="min-h-screen bg-background py-12 animate-fade-in">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Customize Your Journey
              </h1>
              <p className="text-xl text-muted-foreground">
                Select your preferences and see the cost in real-time
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                {Object.entries(groupedOptions).map(([category, options]) => (
                  <div key={category} className="bg-card rounded-2xl p-6 border border-border shadow-lg">
                    <h3 className="text-2xl font-bold text-foreground mb-4">{category}</h3>
                    <div className="space-y-3">
                      {options.map((option) => (
                        <div
                          key={option.id}
                          className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary transition-smooth cursor-pointer"
                          onClick={() => toggleOption(option.id)}
                        >
                          <div className="flex items-center gap-3">
                            <Checkbox
                              checked={selectedOptions.has(option.id)}
                              onCheckedChange={() => toggleOption(option.id)}
                            />
                            <span className="font-medium text-foreground">{option.label}</span>
                          </div>
                          <span className="text-primary font-bold">${option.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Summary Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-4 bg-card rounded-2xl p-6 border border-border shadow-2xl">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Trip Summary</h3>
                  
                  <div className="space-y-4 mb-6">
                    {Array.from(selectedOptions).map((optionId) => {
                      const option = travelOptions.find(opt => opt.id === optionId);
                      if (!option) return null;
                      return (
                        <div key={optionId} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{option.label}</span>
                          <span className="text-foreground font-medium">${option.price}</span>
                        </div>
                      );
                    })}
                  </div>

                  {selectedOptions.size === 0 && (
                    <p className="text-center text-muted-foreground text-sm mb-6">
                      Select options to see your trip cost
                    </p>
                  )}

                  <div className="border-t border-border pt-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-foreground">Total</span>
                      <span className="text-3xl font-bold gradient-tropical bg-clip-text text-transparent">
                        ${calculateTotal()}
                      </span>
                    </div>
                  </div>

                  <Button
                    onClick={handleConfirmBooking}
                    disabled={selectedOptions.size === 0}
                    className="w-full gradient-tropical text-white py-6 font-semibold disabled:opacity-50"
                  >
                    Confirm Booking
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Page 4: Confirmation */}
      {currentPage === "confirmation" && (
        <div className="min-h-screen gradient-tropical flex items-center justify-center p-4 animate-fade-in">
          <div className="text-center max-w-2xl">
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <svg
                className="w-12 h-12 text-white"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Bon Voyage!
            </h1>
            
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Your dream adventure awaits! We've received your booking and will send confirmation details to your email shortly. Get ready for an unforgettable journey.
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">What's Next?</h2>
              <ul className="text-white/90 space-y-3 text-left max-w-md mx-auto">
                <li className="flex items-start gap-3">
                  <span className="text-secondary text-xl">✓</span>
                  <span>Check your email for booking confirmation</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary text-xl">✓</span>
                  <span>Download your travel itinerary</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary text-xl">✓</span>
                  <span>Connect with our travel concierge</span>
                </li>
              </ul>
            </div>

            <Button
              onClick={() => {
                setCurrentPage("register");
                setFormData({ name: "", email: "", phone: "", pin: "" });
                setSelectedOptions(new Set());
              }}
              size="lg"
              className="bg-white text-primary hover:bg-white/90 px-8 py-6 text-lg font-semibold shadow-glow"
            >
              Start New Journey
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default Index;

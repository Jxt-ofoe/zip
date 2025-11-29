import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// --- Icons (Inline SVGs for zero dependencies) ---
const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>
);
const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#C5A059" stroke="#C5A059" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
);
const ArrowRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
);
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);
const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

// --- Mock Data ---
const services = [
  {
    title: "Residential Design",
    description: "Creating warm, luxurious homes tailored to your lifestyle. From cozy apartments to sprawling estates.",
    price: "Starts at $2,000",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Commercial Spaces",
    description: "Office and retail environments that elevate your brand identity and improve employee productivity.",
    price: "Starts at $5,000",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Consultation & Styling",
    description: "Expert advice on color palettes, furniture selection, and layout optimization for DIY enthusiasts.",
    price: "Starts at $500",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800"
  }
];

const portfolio = [
  { id: 1, category: "Residential", title: "Modern Loft", location: "New York, NY", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800" },
  { id: 2, category: "Commercial", title: "Tech Office Hub", location: "Austin, TX", image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800" },
  { id: 3, category: "Residential", title: "Minimalist Villa", location: "Los Angeles, CA", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800" },
  { id: 4, category: "Hospitality", title: "Boutique Hotel", location: "Chicago, IL", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800" },
  { id: 5, category: "Residential", title: "Urban Oasis", location: "Seattle, WA", image: "https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?auto=format&fit=crop&q=80&w=800" },
  { id: 6, category: "Commercial", title: "Artisan Coffee Shop", location: "Portland, OR", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800" }
];

const testimonials = [
  { name: "Sarah Jenkins", role: "Homeowner", text: "Absolutely transformed our living space. The attention to detail and color selection was impeccable. It feels like a completely new home." },
  { name: "Michael Chen", role: "CEO, TechFlow", text: "We wanted an office that felt professional yet welcoming. Luxe Interiors delivered beyond our expectations. Our team loves the new vibe." },
  { name: "Elena Rodriguez", role: "Restaurant Owner", text: "The redesign of our dining area has increased customer retention significantly. Truly a masterclass in mood and lighting." }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      setIsOpen(false);
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className={`font-serif text-2xl font-bold tracking-widest ${scrolled ? 'text-dark' : 'text-dark md:text-white'}`}
        >
          LUXE INTERIORS
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-sm uppercase tracking-wide font-medium hover:text-accent transition-colors ${scrolled ? 'text-dark' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className={`md:hidden ${scrolled ? 'text-dark' : 'text-dark md:text-white'}`} 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <XIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl py-6 flex flex-col items-center space-y-6 md:hidden">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-dark text-lg font-serif"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center bg-gray-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&q=80&w=2000")' }}
      ></div>
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto fade-in">
        <h2 className="text-white/90 text-sm md:text-base uppercase tracking-[0.3em] mb-4">Est. 2024</h2>
        <h1 className="font-serif text-5xl md:text-7xl text-white font-bold leading-tight mb-6">
          Transforming Spaces <br/> Into <span className="text-accent italic">Art</span>
        </h1>
        <p className="text-gray-200 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto">
          Award-winning interior design studio creating bespoke, luxurious, and functional environments for modern living.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <a href="#portfolio" className="px-8 py-3 bg-white text-dark font-medium hover:bg-accent hover:text-white transition-colors duration-300">
            View Portfolio
          </a>
          <a href="#contact" className="px-8 py-3 border border-white text-white font-medium hover:bg-white hover:text-dark transition-colors duration-300">
            Book Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=1000" 
            alt="Designer Portrait" 
            className="w-full h-[500px] object-cover shadow-2xl"
          />
          <div className="absolute -bottom-10 -right-10 bg-off-white p-8 shadow-xl hidden md:block max-w-xs">
            <p className="font-serif text-2xl italic text-dark mb-2">"Design is not just what it looks like, it's how it feels."</p>
            <p className="text-sm uppercase tracking-wide text-gray-500">— Steve Jobs</p>
          </div>
        </div>
        <div>
          <h4 className="text-accent uppercase tracking-widest text-sm font-bold mb-4">About Us</h4>
          <h2 className="font-serif text-4xl md:text-5xl text-dark mb-6">Designing with Passion & Precision</h2>
          <p className="text-gray-600 leading-relaxed mb-6 text-lg font-light">
            Founded on the belief that good design can significantly improve the quality of life, Luxe Interiors has been at the forefront of luxury design for over a decade. We blend aesthetics with functionality to create spaces that are not only beautiful but livable.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8 text-lg font-light">
            Our team of dedicated architects and designers work closely with clients to bring their vision to life, ensuring every detail is perfect, from the initial concept to the final installation.
          </p>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              <span className="text-dark font-medium">10+ Years Experience</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              <span className="text-dark font-medium">Award Winning Designs</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              <span className="text-dark font-medium">Sustainable Practices</span>
            </li>
          </ul>
          <a href="#contact" className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-wide hover:text-dark transition-colors">
            Learn More <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h4 className="text-accent uppercase tracking-widest text-sm font-bold mb-4">Our Expertise</h4>
          <h2 className="font-serif text-4xl text-dark">Tailored Design Solutions</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="group bg-off-white hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <h3 className="font-serif text-2xl text-dark mb-3">{service.title}</h3>
                <p className="text-gray-600 font-light mb-6 line-clamp-3">{service.description}</p>
                <div className="flex justify-between items-center border-t border-gray-200 pt-6">
                  <span className="text-sm font-medium text-gray-500">{service.price}</span>
                  <a href="#contact" className="text-accent font-medium hover:text-dark transition-colors">Inquire</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Residential', 'Commercial', 'Hospitality'];

  const filteredProjects = filter === 'All' 
    ? portfolio 
    : portfolio.filter(item => item.category === filter);

  return (
    <section id="portfolio" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h4 className="text-accent uppercase tracking-widest text-sm font-bold mb-4">Latest Works</h4>
            <h2 className="font-serif text-4xl text-dark">Selected Projects</h2>
          </div>
          <div className="flex flex-wrap gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-sm uppercase tracking-wider px-4 py-2 transition-all ${
                  filter === cat 
                    ? 'bg-dark text-white' 
                    : 'bg-transparent text-gray-500 hover:text-dark border border-transparent hover:border-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group relative overflow-hidden cursor-pointer">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6">
                <p className="text-accent uppercase tracking-widest text-xs font-bold mb-2">{project.category}</p>
                <h3 className="text-white font-serif text-3xl mb-1">{project.title}</h3>
                <p className="text-gray-300 font-light">{project.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-20 bg-dark text-white px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <h2 className="font-serif text-4xl mb-6">Client Stories</h2>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white/5 p-8 rounded-sm text-left">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
              </div>
              <p className="text-gray-300 font-light italic mb-6 leading-relaxed">"{t.text}"</p>
              <div>
                <h5 className="font-serif text-lg">{t.name}</h5>
                <p className="text-xs text-accent uppercase tracking-wide">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <h4 className="text-accent uppercase tracking-widest text-sm font-bold mb-4">Get In Touch</h4>
          <h2 className="font-serif text-4xl text-dark mb-6">Let's Create Your <br/>Dream Space</h2>
          <p className="text-gray-600 font-light text-lg mb-8">
            Ready to start your project? We are currently accepting new clients for the upcoming season. Book a free consultation today.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-off-white p-3 rounded-full text-accent">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div>
                <h5 className="font-serif text-lg">Call Us</h5>
                <p className="text-gray-500">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-off-white p-3 rounded-full text-accent">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div>
                <h5 className="font-serif text-lg">Email Us</h5>
                <p className="text-gray-500">hello@luxeinteriors.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
               <div className="bg-off-white p-3 rounded-full text-accent">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div>
                <h5 className="font-serif text-lg">Visit Studio</h5>
                <p className="text-gray-500">123 Design District, New York, NY</p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-off-white p-8 md:p-10 shadow-sm">
          <div className="mb-6">
            <label className="block text-sm font-bold uppercase tracking-wide text-gray-500 mb-2">Name</label>
            <input 
              type="text" 
              required
              className="w-full bg-white border border-gray-200 p-4 focus:outline-none focus:border-accent transition-colors"
              placeholder="Your Full Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-bold uppercase tracking-wide text-gray-500 mb-2">Email</label>
            <input 
              type="email" 
              required
              className="w-full bg-white border border-gray-200 p-4 focus:outline-none focus:border-accent transition-colors"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div className="mb-8">
            <label className="block text-sm font-bold uppercase tracking-wide text-gray-500 mb-2">Message</label>
            <textarea 
              rows={4} 
              required
              className="w-full bg-white border border-gray-200 p-4 focus:outline-none focus:border-accent transition-colors"
              placeholder="Tell us about your project..."
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            ></textarea>
          </div>
          <button 
            type="submit" 
            disabled={status === 'sending' || status === 'success'}
            className="w-full bg-dark text-white py-4 font-bold uppercase tracking-widest hover:bg-accent transition-colors disabled:opacity-70"
          >
            {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-20 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <a href="#" className="font-serif text-2xl font-bold tracking-widest block mb-6">LUXE INTERIORS</a>
          <p className="text-gray-400 font-light max-w-sm">
            Elevating everyday living through exceptional interior design. We create spaces that tell your story.
          </p>
        </div>
        <div>
          <h4 className="font-serif text-lg mb-6">Quick Links</h4>
          <ul className="space-y-3 text-gray-400 font-light">
            <li><a href="#about" className="hover:text-accent transition-colors">About</a></li>
            <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
            <li><a href="#portfolio" className="hover:text-accent transition-colors">Portfolio</a></li>
            <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg mb-6">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 border border-gray-700 flex items-center justify-center hover:border-accent hover:text-accent transition-colors">
              <InstagramIcon />
            </a>
            <a href="#" className="w-10 h-10 border border-gray-700 flex items-center justify-center hover:border-accent hover:text-accent transition-colors">
              <FacebookIcon />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm font-light">
        &copy; {new Date().getFullYear()} Luxe Interiors. All rights reserved.
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div className="font-sans text-dark antialiased">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
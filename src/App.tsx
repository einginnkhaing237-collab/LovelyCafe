import { useState, useEffect, ReactNode, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  Croissant, 
  Cake, 
  Instagram, 
  Facebook, 
  Twitter, 
  MapPin, 
  Clock, 
  Phone, 
  Menu as MenuIcon, 
  X,
  ChevronRight
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  name: string;
  description: string;
  price: string;
}

interface MenuCategory {
  title: string;
  icon: ReactNode;
  items: MenuItem[];
}

// --- Data ---
const MENU_DATA: MenuCategory[] = [
  {
    title: "Coffee",
    icon: <Coffee className="w-6 h-6" />,
    items: [
      { name: "Espresso", description: "Rich and bold single shot", price: "$3.50" },
      { name: "Cappuccino", description: "Equal parts espresso, steamed milk, and foam", price: "$4.50" },
      { name: "Latte", description: "Espresso with silky steamed milk", price: "$4.75" },
      { name: "Mocha", description: "Espresso with chocolate and steamed milk", price: "$5.25" },
    ]
  },
  {
    title: "Bread & Pastries",
    icon: <Croissant className="w-6 h-6" />,
    items: [
      { name: "Croissant", description: "Flaky, buttery, and golden brown", price: "$3.75" },
      { name: "Sourdough Bread", description: "Traditional crusty loaf with a tangy finish", price: "$7.50" },
      { name: "Chocolate Muffin", description: "Double chocolate with a soft center", price: "$3.95" },
      { name: "Cinnamon Roll", description: "Warm, gooey, and topped with cream cheese icing", price: "$4.25" },
    ]
  },
  {
    title: "Desserts",
    icon: <Cake className="w-6 h-6" />,
    items: [
      { name: "Cheesecake", description: "Creamy New York style with berry compote", price: "$6.50" },
      { name: "Brownie", description: "Fudgy dark chocolate with walnuts", price: "$4.00" },
      { name: "Fruit Tart", description: "Shortcrust pastry with vanilla custard and fresh fruit", price: "$5.75" },
    ]
  }
];

const FEATURED_ITEM = {
  name: "Almond Twice-Baked Croissant",
  description: "Our signature croissant, filled with almond cream and topped with toasted almond flakes. A local favorite that pairs perfectly with a morning latte.",
  price: "$5.50",
  image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800"
};

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Featured', href: '#featured' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-bakery-cream/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-serif font-bold text-bakery-brown tracking-tight">
          Sweet Crumbs
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium hover:text-bakery-accent transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-bakery-brown"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-bakery-cream shadow-lg md:hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium hover:text-bakery-accent transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1920" 
          alt="Bakery Hero" 
          className="w-full h-full object-cover brightness-75"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>
      
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-bakery-pink font-medium tracking-[0.3em] uppercase text-sm mb-4 block">
            Est. 2018
          </span>
          <h1 className="text-5xl md:text-8xl font-serif text-white mb-6 drop-shadow-lg">
            Sweet Crumbs Bakery
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 font-light italic max-w-2xl mx-auto">
            "Freshly baked, every morning with love and the finest ingredients."
          </p>
          <a 
            href="#menu"
            className="inline-block bg-bakery-accent hover:bg-bakery-brown text-white px-10 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg font-medium uppercase tracking-widest text-sm"
          >
            View Menu
          </a>
        </motion.div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70"
      >
        <div className="w-px h-12 bg-white/30 mx-auto" />
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-bakery-cream">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-bakery-accent font-semibold tracking-widest uppercase text-xs mb-4 block">
            Our Story
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-8 text-bakery-brown leading-tight">
            Handcrafted with Passion, <br /> Served with a Smile.
          </h2>
          <div className="space-y-6 text-stone-600 leading-relaxed">
            <p>
              At Sweet Crumbs, we believe that the best things in life are simple. That's why we use traditional techniques and locally sourced organic ingredients to create our breads and pastries.
            </p>
            <p>
              Whether you're stopping in for your morning espresso or picking up a fresh sourdough loaf for dinner, we strive to make every visit a warm and inviting experience. Our café is a place for community, conversation, and of course, exceptional treats.
            </p>
          </div>
          <div className="mt-10 flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-bakery-pink/30 flex items-center justify-center">
              <Coffee className="text-bakery-brown w-6 h-6" />
            </div>
            <div>
              <p className="font-serif font-bold text-bakery-brown">Artisan Coffee</p>
              <p className="text-xs text-stone-500">Sourced from sustainable farms</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&q=80&w=800" 
              alt="Bakery Interior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl hidden lg:block max-w-xs">
            <p className="font-serif italic text-bakery-brown text-lg">
              "The smell of fresh bread is the best perfume in the world."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Menu = () => {
  return (
    <section id="menu" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-bakery-accent font-semibold tracking-widest uppercase text-xs mb-4 block">
            Curated Selection
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-bakery-brown">Our Menu</h2>
          <div className="w-24 h-1 bg-bakery-pink mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {MENU_DATA.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-bakery-cream/30 p-8 rounded-3xl border border-bakery-beige hover:border-bakery-accent transition-colors duration-500"
            >
              <div className="flex items-center space-x-3 mb-10">
                <div className="p-3 bg-bakery-pink/20 rounded-xl text-bakery-brown">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-bakery-brown">{category.title}</h3>
              </div>
              
              <div className="space-y-8">
                {category.items.map((item) => (
                  <div key={item.name} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-serif font-bold text-lg group-hover:text-bakery-accent transition-colors">
                        {item.name}
                      </h4>
                      <span className="text-bakery-brown font-medium">{item.price}</span>
                    </div>
                    <p className="text-sm text-stone-500 font-light italic">
                      {item.description}
                    </p>
                    <div className="w-0 group-hover:w-full h-px bg-bakery-pink/50 mt-4 transition-all duration-500" />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Featured = () => {
  return (
    <section id="featured" className="py-24 px-6 bg-bakery-beige/30">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-xl flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 h-[400px] lg:h-[600px] w-full">
            <img 
              src={FEATURED_ITEM.image} 
              alt={FEATURED_ITEM.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="lg:w-1/2 p-12 lg:p-20">
            <span className="inline-block bg-bakery-pink/40 text-bakery-brown px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Item of the Day
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-bakery-brown mb-6">
              {FEATURED_ITEM.name}
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed mb-8">
              {FEATURED_ITEM.description}
            </p>
            <div className="flex items-center justify-between mb-10">
              <span className="text-3xl font-serif font-bold text-bakery-brown">
                {FEATURED_ITEM.price}
              </span>
              <div className="flex items-center text-bakery-accent">
                <span className="text-sm font-bold uppercase tracking-widest mr-2">Limited Availability</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
            <button className="w-full py-4 bg-bakery-brown text-white rounded-xl hover:bg-bakery-accent transition-colors duration-300 font-bold uppercase tracking-widest text-sm">
              Order Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-stone-900 text-stone-300 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-serif font-bold text-white mb-6">Sweet Crumbs</h3>
            <p className="text-sm leading-relaxed mb-8">
              Crafting moments of sweetness since 2018. Your local sanctuary for fresh bread and artisan coffee.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-bakery-pink transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-bakery-pink transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-bakery-pink transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Location</h4>
            <div className="flex items-start space-x-3 text-sm">
              <MapPin size={18} className="text-bakery-accent shrink-0" />
              <p>123 Baker Street, <br />Pastry District, NY 10001</p>
            </div>
            <div className="flex items-center space-x-3 text-sm mt-4">
              <Phone size={18} className="text-bakery-accent shrink-0" />
              <p>(555) 123-4567</p>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Hours</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Mon - Fri</span>
                <span className="text-white">7:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="text-white">8:00 AM - 7:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-white">8:00 AM - 4:00 PM</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Newsletter</h4>
            <p className="text-xs mb-4">Get fresh updates and special offers.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-stone-800 border-none rounded-l-lg px-4 py-2 text-sm w-full focus:ring-1 focus:ring-bakery-accent outline-none"
              />
              <button className="bg-bakery-accent text-white px-4 py-2 rounded-r-lg hover:bg-bakery-brown transition-colors">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Sweet Crumbs Bakery Café. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-bakery-pink selection:text-bakery-brown">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Featured />
      </main>
      <Footer />
    </div>
  );
}

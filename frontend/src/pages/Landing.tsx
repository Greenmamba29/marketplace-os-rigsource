import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Wrench, Shield, Globe, Truck, DollarSign, PenTool, Search, ArrowRight } from 'lucide-react';

const Landing = () => {
  const stats = [
    { label: 'Machines', value: '85K+' },
    { label: 'Dealers', value: '1.2K' },
    { label: 'Countries', value: '140+' },
  ];

  const features = [
    { title: 'Equipment Search', icon: Search, desc: 'Find specialized machinery with precision filters.' },
    { title: 'Dealer Network', icon: Wrench, desc: 'Connect with certified global equipment dealers.' },
    { title: 'RFQ', icon: PenTool, desc: 'Post requests for custom configurations and bulk orders.' },
    { title: 'Transport', icon: Truck, desc: 'Get international logistics and customs quotes.' },
    { title: 'Financing', icon: DollarSign, desc: 'Flexible leasing and financing options available.' },
    { title: 'Inspection', icon: Shield, desc: 'Third-party mechanical inspection reports.' },
  ];

  return (
    <div className="flex flex-col gap-24 py-12">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-black font-display tracking-tight mb-8"
        >
          HEAVY EQUIPMENT, <br />
          <span className="text-primary">ANYWHERE</span> IN THE WORLD
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-surface-400 max-w-3xl mx-auto mb-12"
        >
          The premier global marketplace for industrial machinery, construction equipment, and mining rigs. Secure transactions, verified dealers, and global logistics.
        </motion.p>
        <div className="flex justify-center gap-4">
          <Link to="/equipment" className="btn btn-primary px-8 py-4 text-lg">Browse Equipment</Link>
          <Link to="/rfq" className="btn btn-secondary px-8 py-4 text-lg">Request Quote</Link>
        </div>

        <div className="grid grid-cols-3 gap-8 mt-24">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-bold font-display">{s.value}</div>
              <div className="text-surface-400 text-sm uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Grid */}
      <section className="bg-surface-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold font-display mb-16 text-center">Global Equipment Infrastructure</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div 
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl border border-surface-100 bg-surface/50 hover:border-primary/50 transition-colors group"
              >
                <f.icon className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-4">{f.title}</h3>
                <p className="text-surface-400">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h2 className="text-4xl font-bold font-display mb-16">How it Works</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            'Specify Equipment',
            'Get Competitive Quotes',
            'Inspection & Verification',
            'Global Delivery'
          ].map((step, i) => (
            <div key={step} className="relative">
              <div className="text-primary/20 text-8xl font-black absolute -top-8 left-1/2 -translate-x-1/2 z-0">{i+1}</div>
              <div className="relative z-10 pt-12">
                <div className="text-xl font-bold">{step}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary/5 rounded-3xl p-16 max-w-7xl mx-auto w-full text-center border border-primary/20">
        <h2 className="text-4xl font-bold font-display mb-8 uppercase italic">Ready to mobilize your next project?</h2>
        <Link to="/register" className="btn btn-primary px-12 py-5 text-xl inline-flex gap-4">
          Join RigSource Today <ArrowRight />
        </Link>
      </section>
    </div>
  );
};

export default Landing;

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Shield, Zap, Globe, CreditCard, BarChart3, Lock, 
  ChevronRight, ArrowRight, CheckCircle2, Star, Users,
  Smartphone, QrCode, FileText, Bell, Search, Settings,
  TrendingUp, Clock, AlertCircle, Check, HelpCircle,
  Mail, Phone, MapPin, ChevronDown, ChevronUp, Menu, X,
  IndianRupee, DollarSign, PieChart, Activity, Download,
  Receipt, Filter, RefreshCw, Eye, EyeOff, LogOut, User,
  LayoutDashboard, History, Wallet, ArrowUpRight, ArrowDownRight,
  Copy, ExternalLink, Sparkles, Layers, Server
} from 'lucide-react';
import { useState } from 'react';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container-width mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-green-gradient flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-navy-800">GlobalPay<span className="text-brand-500">Hub</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Features</a>
            <a href="#security" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Security</a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Pricing</a>
            <a href="#faq" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">FAQ</a>
            <a href="#contact" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Contact</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/login" className="btn-ghost text-sm">Sign In</Link>
            <Link href="/signup" className="btn-primary text-sm !px-4 !py-2">Get Started</Link>
          </div>

          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden glass border-t border-gray-100"
        >
          <div className="px-4 py-4 space-y-3">
            <a href="#features" className="block text-sm font-medium text-gray-600 py-2">Features</a>
            <a href="#security" className="block text-sm font-medium text-gray-600 py-2">Security</a>
            <a href="#pricing" className="block text-sm font-medium text-gray-600 py-2">Pricing</a>
            <a href="#faq" className="block text-sm font-medium text-gray-600 py-2">FAQ</a>
            <a href="#contact" className="block text-sm font-medium text-gray-600 py-2">Contact</a>
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              <Link href="/login" className="btn-ghost text-sm w-full">Sign In</Link>
              <Link href="/signup" className="btn-primary text-sm w-full">Get Started</Link>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-brand-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/5 rounded-full blur-3xl" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container-width mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm mb-6">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span>Enterprise-Grade Payment Platform</span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Accept Payments{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-500">
                Globally
              </span>
              <br />
              Scale Infinitely
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-lg text-white/70 mb-8 max-w-lg">
              Unified payment platform for Indian UPI and International card payments. 
              Built for enterprise with bank-grade security and blazing-fast processing.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <Link href="/signup" className="btn-primary text-base !px-8 !py-4">
                Start Accepting Payments
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#features" className="btn-secondary !bg-white/10 !border-white/20 !text-white hover:!bg-white/20 text-base !px-8 !py-4">
                Explore Features
              </a>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex items-center gap-8 mt-12">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">$2B+</div>
                <div className="text-sm text-white/50">Processed</div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <div className="text-2xl font-bold text-white">99.99%</div>
                <div className="text-sm text-white/50">Uptime</div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <div className="text-2xl font-bold text-white">50K+</div>
                <div className="text-sm text-white/50">Merchants</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block relative"
          >
            <div className="relative">
              {/* Payment Card Mockup */}
              <div className="glass rounded-3xl p-8 max-w-md mx-auto">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-green-gradient flex items-center justify-center">
                      <Globe className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">GlobalPay Hub</div>
                      <div className="text-white/50 text-xs">Payment Terminal</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white/50 text-xs">Status</div>
                    <div className="text-brand-400 text-sm font-medium flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
                      Active
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-white/50 text-xs mb-1">Amount</div>
                    <div className="text-3xl font-bold text-white">₹24,999.00</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                      <div className="text-white/50 text-xs mb-1">Method</div>
                      <div className="text-white text-sm font-medium flex items-center gap-2">
                        <Smartphone className="w-4 h-4 text-brand-400" />
                        UPI
                      </div>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                      <div className="text-white/50 text-xs mb-1">Status</div>
                      <div className="text-brand-400 text-sm font-medium flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Success
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-white/50 text-xs">Transaction ID</div>
                        <div className="text-white text-sm font-mono">TXN-3KX9F2-M4P8</div>
                      </div>
                      <button className="text-brand-400 hover:text-brand-300">
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -right-6 glass rounded-2xl p-4 shadow-glass"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                    <ArrowUpRight className="w-5 h-5 text-brand-400" />
                  </div>
                  <div>
                    <div className="text-white/50 text-xs">Today</div>
                    <div className="text-white font-semibold">+₹1,24,500</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-6 glass rounded-2xl p-4 shadow-glass"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <Globe className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-white/50 text-xs">Countries</div>
                    <div className="text-white font-semibold">40+ Active</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: Smartphone,
      title: 'Indian UPI Payments',
      description: 'Accept payments via PhonePe, Google Pay, Paytm, BHIM, and all UPI apps with dynamic QR codes.',
      color: 'bg-emerald-500/10 text-emerald-600',
    },
    {
      icon: Globe,
      title: 'International Payments',
      description: 'Accept PayPal, Visa, Mastercard, Amex, Apple Pay, and Google Pay worldwide.',
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      icon: QrCode,
      title: 'Dynamic QR Codes',
      description: 'Generate unique QR codes for each transaction with instant payment detection.',
      color: 'bg-purple-500/10 text-purple-600',
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Track revenue, transactions, and customer insights with powerful dashboards.',
      color: 'bg-amber-500/10 text-amber-600',
    },
    {
      icon: Shield,
      title: 'Bank-Grade Security',
      description: 'PCI DSS compliant, encrypted data, JWT auth, and webhook verification.',
      color: 'bg-red-500/10 text-red-600',
    },
    {
      icon: Zap,
      title: 'Instant Settlement',
      description: 'Get your funds settled instantly with automated reconciliation.',
      color: 'bg-sky-500/10 text-sky-600',
    },
  ];

  return (
    <section id="features" className="section-padding bg-gray-50/50">
      <div className="container-width mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-sm mb-4">
            <Layers className="w-4 h-4" />
            Features
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Everything You Need to Accept Payments
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-gray-600 max-w-2xl mx-auto text-lg">
            A complete payment infrastructure built for modern businesses. From UPI to international cards.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="card p-6 group hover:border-brand-200"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-navy-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SecuritySection() {
  const items = [
    { icon: Lock, title: 'PCI DSS Compliant', desc: 'Card data is never stored on our servers' },
    { icon: Shield, title: 'JWT Authentication', desc: 'Secure token-based auth with role access' },
    { icon: Server, title: 'Webhook Verification', desc: 'All webhooks are cryptographically verified' },
    { icon: Eye, title: 'Audit Logging', desc: 'Complete audit trail for every action' },
    { icon: RefreshCw, title: 'Rate Limiting', desc: 'Protection against brute force attacks' },
    { icon: Lock, title: 'XSS & CSRF Protection', desc: 'Advanced security headers and tokens' },
  ];

  return (
    <section id="security" className="section-padding">
      <div className="container-width mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-50 border border-navy-200 text-navy-700 text-sm mb-4">
              <Shield className="w-4 h-4" />
              Security
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
              Built with Security at Its Core
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-600 text-lg mb-8">
              Enterprise-grade security measures to protect every transaction and customer data.
            </motion.p>

            <motion.div variants={stagger} className="space-y-4">
              {items.map((item, i) => (
                <motion.div key={i} variants={fadeInUp} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-800">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-navy-800 rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-brand-500/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-2 text-white/50 text-xs font-mono">security-audit.sh</span>
                </div>
                <pre className="text-sm font-mono text-brand-300/80 leading-relaxed">
{`$ globalpay security audit
✓ HTTPS enabled
✓ CSRF protection active
✓ JWT tokens secured
✓ Rate limiting: 100 req/min
✓ Input validation: PASS
✓ SQL injection: PASS
✓ XSS protection: PASS
✓ Webhook verification: PASS
✓ Audit logging: ACTIVE
✓ PCI compliance: LEVEL 1

Status: ALL CHECKS PASSED`}
                </pre>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      description: 'Perfect for small businesses',
      features: ['100 transactions/month', 'Indian UPI payments', 'Basic dashboard', 'Email support', 'Standard settlement'],
      popular: false,
      cta: 'Get Started Free',
    },
    {
      name: 'Growth',
      price: '₹999',
      period: '/month',
      description: 'For growing businesses',
      features: ['10,000 transactions/month', 'Indian + International', 'Advanced analytics', 'Priority support', 'Instant settlement', 'Custom branding', 'API access'],
      popular: true,
      cta: 'Start Growth Plan',
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large-scale operations',
      features: ['Unlimited transactions', 'All payment methods', 'Custom integrations', 'Dedicated support', 'SLA guarantee', 'White-label solution', 'On-premise option'],
      popular: false,
      cta: 'Contact Sales',
    },
  ];

  return (
    <section id="pricing" className="section-padding bg-gray-50/50">
      <div className="container-width mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-sm mb-4">
            <Wallet className="w-4 h-4" />
            Pricing
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Simple, Transparent Pricing
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-gray-600 max-w-2xl mx-auto text-lg">
            Start free, scale as you grow. No hidden fees.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className={`card p-8 relative ${plan.popular ? 'border-brand-500 shadow-glow-green scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-green-gradient text-white text-sm font-medium rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-navy-800 mb-2">{plan.name}</h3>
              <p className="text-gray-500 text-sm mb-4">{plan.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-navy-800">{plan.price}</span>
                {plan.period && <span className="text-gray-500">{plan.period}</span>}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-brand-500 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className={`w-full ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  const faqs = [
    { q: 'How does GlobalPay Hub work?', a: 'GlobalPay Hub provides a unified API to accept both Indian (UPI) and international (cards, PayPal) payments. Simply integrate our SDK, and start accepting payments in minutes.' },
    { q: 'What payment methods are supported?', a: 'We support UPI (PhonePe, Google Pay, Paytm, BHIM), Visa, Mastercard, American Express, PayPal, Apple Pay, and Google Pay across 40+ countries.' },
    { q: 'Is my data secure?', a: 'Yes. We are PCI DSS Level 1 compliant. Card data is never stored on our servers. We use bank-grade encryption, JWT authentication, and webhook verification for all transactions.' },
    { q: 'How quickly are funds settled?', a: 'Starter plans have T+2 settlement. Growth and Enterprise plans offer instant settlement directly to your bank account.' },
    { q: 'Can I test before going live?', a: 'Absolutely. We provide a full sandbox environment with test credentials for both Indian and international payment methods.' },
    { q: 'What are the transaction fees?', a: 'Indian UPI payments: 0% (free). International cards: 2.9% + ₹30. PayPal: 3.49% + fixed fee. Enterprise plans get custom rates.' },
  ];

  return (
    <section id="faq" className="section-padding">
      <div className="container-width mx-auto max-w-3xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-sm mb-4">
            <HelpCircle className="w-4 h-4" />
            FAQ
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Frequently Asked Questions
          </motion.h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="card overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full px-6 py-4 text-left flex items-center justify-between"
              >
                <span className="font-medium text-navy-800">{faq.q}</span>
                {open === i ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
              </button>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="px-6 pb-4"
                >
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="section-padding bg-gray-50/50">
      <div className="container-width mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-sm mb-4">
              <Mail className="w-4 h-4" />
              Contact
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
              Get in Touch
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-600 text-lg mb-8">
              Have questions? Our team is here to help.
            </motion.p>

            <motion.div variants={stagger} className="space-y-6">
              <motion.div variants={fadeInUp} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-brand-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Email</div>
                  <div className="font-medium text-navy-800">support@globalpayhub.com</div>
                </div>
              </motion.div>
              <motion.div variants={fadeInUp} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-brand-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Phone</div>
                  <div className="font-medium text-navy-800">+91 1800-123-4567</div>
                </div>
              </motion.div>
              <motion.div variants={fadeInUp} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-brand-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Office</div>
                  <div className="font-medium text-navy-800">Mumbai, India</div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card p-8"
          >
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="input-label">First Name</label>
                  <input type="text" className="input-field" placeholder="John" />
                </div>
                <div>
                  <label className="input-label">Last Name</label>
                  <input type="text" className="input-field" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="input-label">Email</label>
                <input type="email" className="input-field" placeholder="john@example.com" />
              </div>
              <div>
                <label className="input-label">Subject</label>
                <input type="text" className="input-field" placeholder="How can we help?" />
              </div>
              <div>
                <label className="input-label">Message</label>
                <textarea className="input-field h-32 resize-none" placeholder="Tell us more..." />
              </div>
              <button type="submit" className="btn-primary w-full">
                Send Message
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy-800 text-white">
      <div className="container-width mx-auto section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-green-gradient flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">GlobalPay<span className="text-brand-400">Hub</span></span>
            </div>
            <p className="text-white/50 text-sm max-w-sm mb-4">
              Enterprise-grade payment platform for Indian and international payments.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
                <Globe className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
                <Mail className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
                <Phone className="w-4 h-4" />
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">SDKs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">PCI Compliance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-sm text-white/30">
          &copy; {new Date().getFullYear()} GlobalPay Hub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <SecuritySection />
      <PricingSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

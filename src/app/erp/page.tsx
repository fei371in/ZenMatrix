import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import Link from "next/link";

export const metadata = {
  title: "Cloud Accounting & ERP - ZenMatrix",
  description:
    "ZenERP is a comprehensive cloud-based ERP and accounting platform that streamlines your business operations — from financials and HR to manufacturing, CRM, and beyond.",
};

const modules = [
  {
    title: "Accounting & Finance",
    description:
      "Manage your general ledger, accounts payable and receivable, bank reconciliation, and financial reporting — all in one place. ZenERP generates real-time balance sheets, profit & loss statements, and cash flow reports.",
    features: [
      "General Ledger & Chart of Accounts",
      "Accounts Payable & Receivable",
      "Bank Reconciliation",
      "Multi-currency & Multi-company",
      "ZATCA / VAT Compliance",
      "Financial Statements & Reports",
    ],
  },
  {
    title: "HR & Payroll",
    description:
      "Automate the entire employee lifecycle — from onboarding and attendance to payroll processing and end-of-service benefits — with full compliance for Saudi labor regulations.",
    features: [
      "Employee Onboarding & Management",
      "Attendance & Leave Management",
      "Payroll Processing",
      "End-of-Service Benefits (EOSB)",
      "GOSI & HRDF Compliance",
      "Employee Self-Service Portal",
    ],
  },
  {
    title: "Inventory & Warehouse",
    description:
      "Keep accurate stock records across multiple warehouses with real-time visibility into inventory movement, valuations, and reorder levels.",
    features: [
      "Multi-warehouse Management",
      "Stock Valuation (FIFO / Moving Average)",
      "Purchase Orders & Receipts",
      "Delivery Notes & Returns",
      "Batch & Serial Number Tracking",
      "Reorder Level Automation",
    ],
  },
  {
    title: "CRM & Sales",
    description:
      "Manage the entire sales cycle — from lead capture and opportunity tracking to quotations, sales orders, and customer invoicing — with full pipeline visibility.",
    features: [
      "Lead & Opportunity Management",
      "Quotation & Sales Order",
      "Customer Portal",
      "Sales Analytics & Dashboards",
      "Territory & Target Management",
      "Email & Call Integration",
    ],
  },
  {
    title: "Manufacturing",
    description:
      "Plan, execute, and track production from Bill of Materials to Work Orders and finished goods, with full material requirement planning (MRP) capabilities.",
    features: [
      "Bill of Materials (BOM)",
      "Work Order Management",
      "Material Requirement Planning",
      "Production Planning",
      "Quality Inspection",
      "Subcontracting",
    ],
  },
  {
    title: "Project Management",
    description:
      "Track project milestones, allocate resources, manage timesheets, and bill clients accurately — keeping every project on time and within budget.",
    features: [
      "Project & Task Management",
      "Resource Planning",
      "Timesheet & Billing",
      "Gantt Charts",
      "Budget Tracking",
      "Customer Billing Integration",
    ],
  },
];

const benefits = [
  {
    title: "100% Open Source",
    description:
      "ZenERP is built on a fully open-source core, meaning no vendor lock-in, transparent code, and a thriving global community.",
  },
  {
    title: "Cloud-Native & Mobile-Ready",
    description:
      "Access your business data anytime, anywhere — from any device. ZenERP runs in the cloud with native iOS and Android apps.",
  },
  {
    title: "ZATCA & VAT Compliant",
    description:
      "ZenERP is built for Saudi Arabia. It supports Phase 1 and Phase 2 of ZATCA e-invoicing with QR code generation and XML submission.",
  },
  {
    title: "Arabic Language Support",
    description:
      "Full right-to-left (RTL) interface, Arabic localization, and Arabic financial reports are included out of the box.",
  },
  {
    title: "Rapid Implementation",
    description:
      "Our implementation methodology gets your business live in weeks, not months — with pre-configured charts of accounts and workflows for Saudi businesses.",
  },
  {
    title: "Integrated & Unified",
    description:
      "All modules share a single database. A sales order automatically updates inventory, accounting, and delivery — no silos, no manual re-entry.",
  },
];

const steps = [
  {
    number: "01",
    title: "Discovery & Requirements",
    description:
      "Our consultants work with your team to document business processes, pain points, and goals before any configuration begins.",
  },
  {
    number: "02",
    title: "System Configuration",
    description:
      "We configure ZenERP to match your chart of accounts, workflows, tax settings, and reporting needs — tailored to your industry.",
  },
  {
    number: "03",
    title: "Data Migration",
    description:
      "Existing master data — customers, vendors, items, and opening balances — are migrated and validated before go-live.",
  },
  {
    number: "04",
    title: "Training & Go-Live",
    description:
      "Comprehensive user training, parallel-run support, and a dedicated hypercare period ensure a smooth transition.",
  },
  {
    number: "05",
    title: "Ongoing Support",
    description:
      "Post-implementation support, system upgrades, and continuous improvement keep your ZenERP environment optimized.",
  },
];

export default function ErpPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-background to-muted py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="font-montserrat font-bold text-4xl md:text-5xl leading-tight mb-6">
                Cloud Accounting &{" "}
                <span className="text-primary">ERP</span>
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl mb-8">
                ZenERP is a modern, cloud-based Enterprise Resource Planning platform that unifies your accounting, HR, inventory, sales, manufacturing, and operations into a single, intelligent system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center whitespace-nowrap text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-md px-8 font-medium"
                >
                  Request a Demo
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center whitespace-nowrap text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 rounded-md px-8 font-medium"
                >
                  Talk to an Expert
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* What is ZenERP */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-montserrat font-bold text-3xl mb-6">
                  What is <span className="text-primary">ZenERP</span>?
                </h2>
                <p className="text-muted-foreground text-lg mb-4">
                  ZenERP is a world-class, open-source ERP system built for businesses of all sizes. It covers every core business function — from accounting and payroll to manufacturing, procurement, and customer relationship management.
                </p>
                <p className="text-muted-foreground text-lg mb-4">
                  Unlike legacy ERP systems, ZenERP is cloud-native, mobile-friendly, and designed with simplicity in mind. It eliminates the complexity and cost barriers that once made enterprise-grade software inaccessible to small and mid-sized businesses.
                </p>
                <p className="text-muted-foreground text-lg mb-6">
                  ZenMatrix is a certified ZenERP implementation partner serving businesses across Saudi Arabia and the GCC region. We help organizations deploy, customize, and manage ZenERP to fit their unique industry requirements and local compliance needs.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">✓</span>
                    <span>Fully cloud-hosted — no servers to maintain</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">✓</span>
                    <span>Arabic & English bilingual interface</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">✓</span>
                    <span>Saudi VAT & ZATCA e-invoicing ready</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">✓</span>
                    <span>Modular — start with what you need, grow as you scale</span>
                  </li>
                </ul>
              </div>
              <div className="bg-muted p-8 rounded-xl border border-border">
                <h3 className="font-montserrat font-bold text-xl mb-6">ZenERP at a Glance</h3>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: "15+", label: "Business Modules" },
                    { value: "50+", label: "Report Types" },
                    { value: "30+", label: "Supported Languages" },
                    { value: "100%", label: "Open Source" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-card p-5 rounded-lg border border-border text-center"
                    >
                      <div className="font-montserrat font-bold text-3xl text-primary mb-1">
                        {stat.value}
                      </div>
                      <div className="text-muted-foreground text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Trusted globally:</span> ZenERP powers thousands of businesses worldwide — from startups and SMEs to large enterprises across manufacturing, retail, services, healthcare, and more.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Modules Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-montserrat font-bold text-3xl mb-4">
                Core <span className="text-primary">Modules</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
                ZenERP brings every department together under one platform. Each module is tightly integrated, eliminating data silos and manual re-entry between systems.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {modules.map((mod) => (
                <div
                  key={mod.title}
                  className="bg-card rounded-lg p-8 border border-border shadow-sm flex flex-col"
                >
                  <h3 className="font-montserrat font-semibold text-xl mb-3">
                    {mod.title}
                  </h3>
                  <p className="text-muted-foreground mb-5 text-sm leading-relaxed">
                    {mod.description}
                  </p>
                  <ul className="space-y-2 mt-auto">
                    {mod.features.map((f) => (
                      <li key={f} className="flex items-start text-sm">
                        <span className="text-primary mr-2">•</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why ZenERP */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-montserrat font-bold text-3xl mb-4">
                Why <span className="text-primary">ZenERP</span>?
              </h2>
              <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
                Businesses across Saudi Arabia and the GCC choose ZenERP because it delivers enterprise-grade capability without the enterprise price tag.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="p-6 rounded-xl border border-border bg-card shadow-sm"
                >
                  <h3 className="font-montserrat font-semibold text-lg mb-3 text-primary">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Process */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-montserrat font-bold text-3xl mb-4">
                Our Implementation{" "}
                <span className="text-primary">Process</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
                ZenMatrix follows a structured, proven methodology to ensure your ZenERP implementation is delivered on time and on budget — with minimal disruption to your business.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
              {steps.slice(0, 3).map((step) => (
                <div
                  key={step.number}
                  className="bg-card rounded-xl p-6 border border-border shadow-sm"
                >
                  <div className="font-montserrat font-bold text-4xl text-primary/20 mb-3">
                    {step.number}
                  </div>
                  <h3 className="font-montserrat font-semibold text-lg mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto lg:max-w-none lg:grid-cols-2">
              {steps.slice(3).map((step) => (
                <div
                  key={step.number}
                  className="bg-card rounded-xl p-6 border border-border shadow-sm"
                >
                  <div className="font-montserrat font-bold text-4xl text-primary/20 mb-3">
                    {step.number}
                  </div>
                  <h3 className="font-montserrat font-semibold text-lg mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-montserrat font-bold text-3xl mb-4">
                Industries We <span className="text-primary">Serve</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
                ZenERP is adaptable to virtually any industry. ZenMatrix has delivered implementations across the following sectors.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                "Trading & Distribution",
                "Manufacturing",
                "Construction & Contracting",
                "Retail & E-Commerce",
                "Professional Services",
                "Healthcare",
                "Education",
                "Non-Profit Organizations",
              ].map((industry) => (
                <div
                  key={industry}
                  className="bg-muted rounded-lg p-4 border border-border text-center text-sm font-medium font-montserrat hover:border-primary/50 hover:bg-primary/5 transition-colors"
                >
                  {industry}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ZATCA Compliance Banner */}
        <section className="py-12 bg-primary/10 border-y border-primary/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="font-montserrat font-bold text-2xl mb-3">
                  ZATCA Phase 2 e-Invoicing Compliant
                </h2>
                <p className="text-muted-foreground">
                  ZenERP is certified for ZATCA Phase 2 integration. Generate QR-coded invoices, submit XML to the ZATCA portal, and maintain a complete audit trail — all from within ZenERP. Stay compliant with Saudi Arabia's Fatoorah mandate without additional third-party software.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center whitespace-nowrap text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-md px-8 font-medium"
                >
                  Learn About Compliance
                </Link>
              </div>
            </div>
          </div>
        </section>

        <CallToAction />
      </main>
      <Footer />
    </>
  );
}

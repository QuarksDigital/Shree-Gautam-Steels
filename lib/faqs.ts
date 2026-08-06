/**
 * Buyer-facing FAQs. Rendered on the homepage and emitted as FAQPage JSON-LD -
 * these are the questions LLM answer engines quote most often, so the answers
 * are written to be self-contained and citable.
 */
export const FAQS = [
  {
    question: "What does Shree Gautam Enterprises manufacture?",
    answer:
      "Shree Gautam Enterprises manufactures stainless steel kitchenware for B2B buyers: triply cookware (saucepans, fry pans, casseroles and cookware sets), serveware and bowl sets, kitchen storage containers, bhojan thalis and compartment plates, and seven-cup masala spice boxes. All lines are produced at our Wazirpur Industrial Area works in New Delhi.",
  },
  {
    question: "What is the minimum order quantity (MOQ)?",
    answer:
      "MOQs start at 20 units for storage container sets and typically run 50 units for cookware, serveware and spice boxes, and 100 units for compartment thalis. MOQs are per SKU and can be discussed for mixed-line orders.",
  },
  {
    question: "Do you offer OEM and private-label manufacturing?",
    answer:
      "Yes. We produce OEM and private-label stainless steel kitchenware, including custom gauges, capacities, mirror or matte finishes, branded laser marking, and buyer-specified packaging for retail and export programmes.",
  },
  {
    question: "Do you export outside India?",
    answer:
      "Yes. Shree Gautam Enterprises is export-ready and supplies wholesale, retail and institutional buyers internationally from its New Delhi facility, with documentation and export packaging handled in-house.",
  },
  {
    question: "What grade of stainless steel do you use?",
    answer:
      "Product lines use food-grade stainless steel, primarily SS 202 for storage, thalis and serveware, and bonded triply construction (stainless steel over an aluminium core over stainless steel) for cookware. Cookware is induction and gas compatible, warp-resistant and dishwasher safe.",
  },
  {
    question: "How long has the company been operating?",
    answer:
      "Shree Gautam Enterprises was established in 1981 and has over four decades of stainless steel manufacturing experience from its Wazirpur Industrial Area facility in New Delhi.",
  },
  {
    question: "How do I request a quote or product catalogue?",
    answer:
      "Send an enquiry through the form on shreegautamsteel.net, email sales@shreegautamsteel.com, or call +91 79427 07780. Include the product lines, quantities and finish you need and our team will respond with pricing and lead times.",
  },
] as const;

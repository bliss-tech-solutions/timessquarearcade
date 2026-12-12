/**
 * Company-wide content. Edit text, phone numbers and emails here.
 */
export const company = {
  name: 'Times Square Arcade Group',
  shortName: 'Times Group',
  legalName: 'Times Infrabuild LLP',
  tagline: "Ahmedabad's Most Trusted Real Estate Organization",
  logo: '/media/brand/logo-gold.png',
  mark: '/media/brand/mark.svg',
  address: {
    title: 'Time Square Corporate House',
    lines: ['Thaltej–Shilaj Road, Thaltej', 'Ahmedabad, Gujarat – 380059'],
    mapQuery: 'Times Square Corporate House, Thaltej Shilaj Road, Ahmedabad',
  },
  emails: {
    info: 'info@timessquarearcadegroup.com',
    sales: 'sales@timessquarearcadegroup.com',
  },
  phones: ['+91 99982 34512', '+91 97129 30200'],
  whatsapp: '919998234512',
  socials: {
    facebook: 'https://www.facebook.com/timesgroups',
    instagram: 'https://www.instagram.com/timessquare.group/',
  },
  copyrightYear: new Date().getFullYear(),
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export const homeStats = [
  { value: 50, suffix: '+', label: 'Individual Corporate Houses' },
  { value: 2000, suffix: '+', label: 'Units Developed' },
  { value: 3000, suffix: '+', label: 'Happy Families' },
  { value: 9, suffix: '', label: 'Landmark Projects' },
];

export const pillars = [
  {
    title: 'High Quality Products',
    text: 'Durable, efficient real estate built for longevity, aesthetics and optimal performance across residential and commercial spaces.',
  },
  {
    title: 'Comprehensive Amenities',
    text: 'Thoughtfully planned clubhouses, pools, gyms, landscaped gardens, security and parking — everything a well-considered address needs.',
  },
  {
    title: 'Professional Services',
    text: 'Smooth transactions, legal support, property management and a team committed to your satisfaction at every step.',
  },
  {
    title: 'Green & Clean Environment',
    text: 'Projects wrapped in greenery that promote healthy living with clean air and sustainable practices.',
  },
  {
    title: 'Absolute Security',
    text: '24/7 surveillance, gated access, trained security personnel and advanced safety systems for complete peace of mind.',
  },
  {
    title: 'Humanitarian Community',
    text: 'Communities that foster inclusivity, neighbourly support, shared values and a genuinely harmonious way of life.',
  },
];

export const values = [
  {
    title: 'Mission',
    text: 'To create exceptional living spaces that blend luxury, comfort and sustainability, providing our clients with outstanding value and a seamless real estate experience.',
  },
  {
    title: 'Vision',
    text: 'To become a leading real estate brand, known for transforming urban landscapes with innovative designs and sustainable development, enhancing the quality of life for our communities.',
  },
  {
    title: 'Values',
    text: 'Integrity, innovation, customer focus, sustainability, excellence, transparency, quality, community, trust, responsibility, creativity, reliability, dedication and respect.',
  },
];

export const directorMessage = [
  "At Times Group, we believe that real estate is more than just buildings and spaces — it's about creating lasting value and enriching lives. Our journey has been defined by trust, transparency, and a relentless commitment to excellence.",
  'As we continue to grow and evolve, our focus remains on delivering innovative, sustainable, and customer-centric solutions. We are proud of the milestones we’ve achieved, but we remain driven by the opportunities that lie ahead.',
  'Our team is the backbone of our success. It’s their passion, integrity, and vision that empower us to take bold steps and reach new heights. At Times, we foster a culture of collaboration, continuous learning, and professional growth — because we know that when our people grow, so does our impact.',
  'I invite you to be a part of our journey — whether as a customer, a partner, or a member of our growing team. Together, let’s build spaces that inspire and a future we can all be proud of.',
];

export const testimonials = [
  {
    quote:
      'The builder exceeded all expectations. Every detail of my new home reflects quality, luxury, and thoughtful design. From the initial consultation to final handover, their professionalism and commitment to excellence stood out.',
    name: 'Homeowner',
    project: 'Times Square Arcade Group',
  },
  {
    quote:
      'Absolutely delighted with my home! The builder delivered on every promise — top-tier materials, elegant finishes, and seamless service. The entire experience was smooth and transparent. Truly a builder who cares about both the property and the people.',
    name: 'Homeowner',
    project: 'Times Square Arcade Group',
  },
];

export const faqs = [
  {
    group: 'Buying a home',
    items: [
      {
        q: 'How do I book a site visit?',
        a: 'Fill in the enquiry form on any page or call our sales team. We will confirm a convenient date and time and have a relationship manager walk you through the project, sample flat or site.',
      },
      {
        q: 'Are your projects RERA registered?',
        a: 'Where a project is RERA registered, its certificate is available on the project page under “Downloads”. You can also verify registrations on the Gujarat RERA portal.',
      },
      {
        q: 'Can I get a home loan for your projects?',
        a: 'Our sales team can guide you on home loan options with banks and housing finance companies and help you with the documentation required.',
      },
      {
        q: 'Which projects are ready to move in?',
        a: 'Times 104 and Times 40 have received BU permission. Visit the Completed Projects page or speak with our sales team for current availability.',
      },
    ],
  },
  {
    group: 'Commercial & investment',
    items: [
      {
        q: 'Do you offer corporate offices and showrooms?',
        a: 'Yes. Times Marvel (ongoing) offers exclusive corporate offices on Zydus Road, Thaltej. Our completed commercial landmarks include Times Corporate Park, Times Square Grand and Times Square Arcade I & II.',
      },
      {
        q: 'Can NRIs invest in your projects?',
        a: 'Absolutely. NRIs can purchase residential and commercial property in India. Visit our NRI page and register — our team will guide you through the process remotely, including documentation and payments.',
      },
      {
        q: 'Do you consider joint ventures?',
        a: 'Yes. Landowners and partners interested in joint development can reach us at our corporate office or via the contact form.',
      },
    ],
  },
];

export const contact = {
  phone: "(706) 754-6033",
  phoneHref: "tel:+17067546033",
  email: "info@davidsonwelldrillinginc.com",
  emailHref: "mailto:info@davidsonwelldrillinginc.com",
  street: "3454 Old Historic 441",
  city: "Turnerville, GA 30580",
  mapHref: "https://www.google.com/maps/search/?api=1&query=3454+Old+Historic+441%2C+Turnerville%2C+GA+30580",
  serviceArea: "Northeast Georgia & Western South Carolina",
};

export const pageLinks = {
  services: "/services",
  ourWork: "/our-work",
  products: "/products",
  about: "/about",
  faqs: "/faqs",
};

// Unsplash imagery is representative photography, not Davidson project work.
export const photos = {
  drilling: {
    src: "https://images.unsplash.com/photo-1748036564757-2bf6ead3488e?auto=format&fit=crop&w=1600&q=82",
    alt: "A tracked mobile drill rig set up in a grassy field.",
    credit: "Roger Starnes Sr",
    creditUrl: "https://unsplash.com/photos/a-drilling-rig-is-set-up-in-a-grassy-field-7IZNzYiZwxo",
  },
  irrigation: {
    src: "https://images.unsplash.com/photo-1781816927227-34b5fbef5c6c?auto=format&fit=crop&w=1100&q=82",
    alt: "Aerial illustrative photo of agricultural fields and irrigation equipment spraying water.",
    credit: "Bernd Dittrich",
    creditUrl: "https://unsplash.com/photos/aerial-view-of-agricultural-fields-with-irrigation-equipment-spraying-water-YgSslDDjX8Y",
  },
  pipes: {
    src: "https://images.unsplash.com/photo-1795350724738-6a3e4e54a92e?auto=format&fit=crop&w=1100&q=82",
    alt: "Illustrative industrial water pipes and blue valves in a mechanical room.",
    credit: "Paréj Richárd",
    creditUrl: "https://unsplash.com/photos/industrial-pipes-with-blue-valves-O1hTY20ELmM",
  },
  water: {
    src: "https://images.unsplash.com/photo-1770149683150-8fa77530c5c0?auto=format&fit=crop&w=1200&q=82",
    alt: "Illustrative water being pumped into a pond in a rural setting.",
    credit: "Bernd Dittrich",
    creditUrl: "https://unsplash.com/photos/water-being-pumped-into-a-pond-from-a-machine-3to-jRLc5NE",
  },
  equipment: {
    src: "https://images.unsplash.com/photo-1769695832228-ab959c7c7e0d?auto=format&fit=crop&w=1100&q=82",
    alt: "Illustrative industrial machinery, pipes, and tanks.",
    credit: "Haberdoedas",
    creditUrl: "https://unsplash.com/photos/industrial-machinery-with-pipes-and-tanks-indoors-iENM_LrJv9s",
  },
  stream: {
    src: "https://images.unsplash.com/photo-1781447175998-2fd481fd1f93?auto=format&fit=crop&w=1300&q=82",
    alt: "A clear stream winding through green woodland.",
    credit: "Jezz Lundkvist",
    creditUrl: "https://unsplash.com/photos/forest-stream-with-green-banks-and-mossy-trees-db2fMyNgM7Q",
  },
};

export const services = [
  {
    number: "01",
    title: "Residential water wells",
    description: "New wells for homes, and the water system around them.",
    image: photos.drilling,
  },
  {
    number: "02",
    title: "Commercial water systems",
    description: "Wells and systems for businesses, farms, and larger properties.",
    image: photos.irrigation,
  },
  {
    number: "03",
    title: "Pumps & pump service",
    description: "Pump sales, service, and the equipment that keeps water moving.",
    image: photos.pipes,
  },
  {
    number: "04",
    title: "Hydro-fracturing",
    description: "An option to discuss when an existing well is producing less water. It is not right for every well, and results are not guaranteed.",
  },
  {
    number: "05",
    title: "Geothermal vertical loops",
    description: "Ground-loop drilling and down-hole installation for geothermal systems.",
  },
  {
    number: "06",
    title: "Trenching & excavation",
    description: "Line trenches, site access, and related ground work.",
  },
  {
    number: "07",
    title: "Well abandonment",
    description: "Permanent closure of a well that is no longer in use.",
  },
];

export const products = [
  {
    title: "Submersible pumps",
    description: "Pump sales for residential and commercial systems. Ask the team about current models and availability.",
    image: photos.water,
  },
  {
    title: "Pressure tanks",
    description: "Equipment around the pump that helps keep water moving through the system.",
    image: photos.equipment,
  },
  {
    title: "Switches & controls",
    description: "Pressure switches and pump controls, selected to suit the system they serve.",
    image: photos.pipes,
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Start the conversation",
    copy: "Describe the property and what you are seeing, hearing, or planning. You do not need the technical words.",
  },
  {
    number: "02",
    title: "Discuss the right service",
    copy: "The team can identify what information is needed and which service may fit your situation.",
  },
  {
    number: "03",
    title: "Review the estimate and plan",
    copy: "Talk through the proposed scope, timing, and next steps before work is scheduled.",
  },
  {
    number: "04",
    title: "Schedule the work",
    copy: "Coordinate the details directly with Davidson as the project moves forward.",
  },
];

export const faqs = [
  {
    question: "What areas does Davidson serve?",
    answer: "Davidson serves Northeast Georgia and Western South Carolina from its home base in Turnerville, Georgia. Call with your town or county to confirm availability for your site.",
  },
  {
    question: "What should I do if my well’s water output has decreased?",
    answer: "Describe what changed and when: no water, lower pressure, or a well that struggles during heavy use. If you have well records, pump information, or past service paperwork, keep it nearby for the call.",
  },
  {
    question: "Could hydro-fracturing help an existing well?",
    answer: "It may be an option for some existing low-yield wells, but it is not right for every well and does not guarantee more water. The first step is to discuss the well’s construction, history, and symptoms with Davidson.",
  },
  {
    question: "Does Davidson install complete geothermal systems?",
    answer: "Davidson’s published scope is vertical ground-loop drilling and down-hole installation. The geothermal or HVAC contractor specifies the system and handles the indoor equipment and commissioning.",
  },
  {
    question: "How do I request an estimate?",
    answer: "Call (706) 754-6033 with the property location, the service you are considering, and a short description of the project or issue. If you are not sure which service fits, that is a fine place to start.",
  },
];

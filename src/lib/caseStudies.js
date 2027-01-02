/* ════════════════════════════════════════════════════════════════
   SEO and lead-generation content for each /works/<slug> case study.
   Keyword map and reasons: seo/case-study-keyword-audit.md.

   Rules for this file:
   - Features describe what is on the client's live site (checked 31 Dec 2026).
   - No invented results, traffic, rankings or client quotes.
   - "Planning" tips are general advice for the buyer's industry.
   - No "fixed price" wording: Ivoniz sends written quotes.

   Fields: seoTitle (≤60), description (≤158), h1, outline, intro,
   features [{title,text}], tips {heading, intro, items [[t,d]]},
   analysis {heading, intro, cols, rows, footer} (optional table),
   faqs [{q,a}], form {heading, text, props}, links [{href,label}],
   relatedSlugs (blog), wa (WhatsApp message).
   ════════════════════════════════════════════════════════════════ */

const W = "/website-development";

export const CASE_STUDIES = {
  /* ── VNV Collections, Rwanda (live store checked 2 Jan 2027) ───
     No search volumes: Ubersuggest's daily limit was used up and Semrush has
     no units. Orders are NOT paid on the website: never write that the store
     takes Mobile Money at checkout. */
  "vnv-collections": {
    seoTitle: "Ecommerce Website in Rwanda: VNV Collections Case Study",
    description: "How the VNV Collections jewellery store in Kigali works: WhatsApp orders, MTN MoMo and Airtel Money after confirmation, and delivery across Rwanda.",
    h1: "Ecommerce Website",
    outline: "for VNV Collections, Kigali",
    intro: "VNV Collections sells fashion jewellery online from Kigali, Rwanda. Ivoniz LLP designed and built its store around the way its customers order: choose on a phone, send the order on WhatsApp, and pay by Mobile Money once the shop has confirmed it.",
    features: [
      { title: "WhatsApp checkout with an order ID", text: "Customers fill a bag and enter their details. The store then writes the whole order as a WhatsApp message with an order ID, ready to send." },
      { title: "Mobile Money after confirmation", text: "Customers choose MTN MoMo or Airtel Money and pay only after the shop confirms the order. Nothing is charged on the website." },
      { title: "Delivery by district", text: "The checkout asks for the district and can take an exact map location, so the rider can find the address. Kigali has free delivery over RF 30,000, and the bag shows how much more is needed." },
      { title: "Filters for price, person and occasion", text: "Shoppers can search, sort, set a price range, shop for women, men or unisex, and open wedding and gift ideas in one tap." },
      { title: "Guest checkout and accounts", text: "No account is needed to order. Customers who sign in, with Google or a password, can see their orders and follow delivery." },
      { title: "Built for phones first", text: "A fixed bottom menu, a Buy now bar on product pages, and an option to add the store to the phone's home screen, where it opens like an app." },
    ],
    analysis: {
      heading: "Why an online store in Rwanda needs a different checkout",
      intro: "We went through the live store step by step. These are the decisions that shape it, and what another shop can learn from each one.",
      cols: ["Decision", "How the store does it", "Why it helps"],
      rows: [
        ["Payment", "The shop confirms the order first, then sends Mobile Money details", "Stock and the delivery fee are settled before any money moves, so there is less to refund"],
        ["Ordering", "The website builds the order; WhatsApp carries it", "The customer gets a real person to talk to, and the shop gets a complete order instead of a loose chat"],
        ["Trust", "Every key page says the shop never asks for a MoMo PIN and names the one number to pay", "A first-time buyer's biggest worry is answered before they have to ask"],
        ["Delivery", "Times and fees are shown for Kigali and for other districts", "Customers know what to expect before they order, not after"],
        ["Basket size", "A progress bar in the bag counts up to free delivery", "It gives shoppers a clear, honest reason to add one more piece"],
        ["Search", "Category and product pages name Kigali, and some add the Kinyarwanda and French words, such as impeta and bague for rings", "The pages can match more of the ways local customers search"],
      ],
      footer: "On 2 January 2027 the store listed 51 pieces in six categories, priced in Rwandan francs from RF 500 to RF 34,000. This is our analysis of how the store is built, not a report of its sales. Prices, stock and delivery terms can change.",
    },
    tips: {
      heading: "Planning an online store in Rwanda or East Africa?",
      intro: "Decide these five things before you ask anyone for a price:",
      items: [
        ["Pay now or pay after?", "Automatic payment at checkout is quicker. Paying after confirmation suits shops with limited stock or delivery fees that vary. Choose the one your team can run every day."],
        ["Who answers WhatsApp?", "A WhatsApp checkout only works if someone replies. Set the hours, show them on the site, and agree who covers busy days."],
        ["Set delivery zones first", "List where you deliver, how long it takes and what it costs. Put it on the product page, not only at checkout."],
        ["Plan for phones and mobile data", "Keep pages light, photos compressed and buttons easy to reach with a thumb."],
        ["Photograph before you build", "Two or three clear photos of each product, in the same light and size, do more for sales than any design effect."],
      ],
    },
    faqs: [
      { q: "Can you build an ecommerce website for a business in Rwanda?", a: "Yes. We designed and built the VNV Collections store in Kigali, and it is live now. Our team is in Kozhikode, India, and we have no office in Rwanda, so we work by WhatsApp, video call and email." },
      { q: "Can my online store accept MTN MoMo and Airtel Money?", a: "Yes, in one of two ways. Customers can pay after you confirm the order, as VNV Collections does, or pay automatically at checkout through a payment provider. The second way needs a merchant account approved for your business, so we check what is available to you before we quote." },
      { q: "Do I need an online payment gateway to start selling?", a: "No. VNV Collections takes orders through its website and WhatsApp, then collects Mobile Money after confirming each one. You can start that way and add automatic payment later if order numbers justify it." },
      { q: "How much does an ecommerce website cost in Rwanda?", a: "It depends on the number of products, how customers will pay, delivery rules and languages. Tell us those four things and we'll send a written quote in US dollars." },
      { q: "Do you work with businesses in other African countries?", a: "Yes, remotely. Payment and delivery differ in each country, so we start by checking which mobile money and card options your business can use." },
    ],
    form: {
      heading: "Planning an online store in Africa?",
      text: "Tell us what you sell, roughly how many products you have, and how your customers like to pay. We reply with questions and a written quote.",
      props: {
        idPrefix: "cs-vnv", subject: "online store", leadType: "ecommerce_quote", location: "case_study_vnv_form",
        question: "What do you need?",
        messageHint: "What you sell, number of products, how customers pay, and where you deliver.",
        types: [{ id: "store", label: "New online store" }, { id: "whatsapp", label: "WhatsApp ordering store" }, { id: "redesign", label: "Store redesign" }, { id: "other", label: "Not sure yet" }],
        places: ["Kigali", "Elsewhere in Rwanda", "Another African country", "UAE / GCC", "India", "Other"],
        requirePlace: true,
        phonePlaceholder: "+250 …",
      },
    },
    links: [
      { href: `${W}/ecommerce-website-development`, label: "Ecommerce website development" },
      { href: "/works/nizra-gold-and-diamonds", label: "Jewellery showroom website case study" },
      { href: "/works/gaming-qatar", label: "Shopify store case study" },
      { href: "/digital-marketing/seo-services/ecommerce-seo-services", label: "Ecommerce SEO" },
    ],
    relatedSlugs: ["product-page-checklist", "cart-abandonment-reasons", "ecommerce-website-no-sales"],
    wa: "Hi Ivoniz, I saw the VNV Collections store in Rwanda. I'd like an online store for my business.",
  },

  /* ── 1. Hospital ─────────────────────────────────────────────── */
  "rivaura-hospital": {
    seoTitle: "Hospital Website Design: Rivaura Hospital Case Study",
    description: "How Ivoniz designed the Rivaura Hospital website in Malappuram: doctor profiles, departments, appointments, 24/7 emergency contact and local SEO.",
    h1: "Hospital Website Design",
    outline: "for Rivaura Hospital",
    intro: "Rivaura Hospital is a multispeciality hospital in Areekode, Malappuram. Ivoniz LLP designed and built its website so patients can find a doctor, see departments and facilities, call the emergency line or book an appointment from their phone.",
    features: [
      { title: "Department pages", text: "Separate pages for orthopaedics, dermatology, ENT, family medicine, lifestyle medicine and general surgery, so each speciality can be found on Google on its own." },
      { title: "Doctor profiles", text: "A page for every doctor with their qualifications and department. Patients often search a doctor's name before they visit." },
      { title: "Emergency and appointment numbers", text: "The 24/7 emergency number and the appointment number sit at the top of every page, with a tap-to-call link on mobile." },
      { title: "Appointment and WhatsApp", text: "An appointments page and a WhatsApp link with a ready message, for patients who would rather not call." },
      { title: "Facilities and health packages", text: "Casualty, ICU, operation theatres, diagnostics, lab and pharmacy are listed with what each offers, plus a health packages page." },
      { title: "Health articles for local search", text: "Articles such as 'Best Multispeciality Hospital in Areekode' and '24/7 Emergency Hospital in Areekode' help the hospital show up for local searches." },
    ],
    tips: {
      heading: "Planning a hospital or clinic website?",
      intro: "What the Rivaura project showed us about hospital websites in Kerala and the Gulf:",
      items: [
        ["Put the emergency number first", "Most hospital visits start on a phone. A visible, tappable emergency number matters more than any banner."],
        ["One page per doctor and department", "Patients search 'orthopaedic doctor near me' or a doctor's name. Separate pages give Google something to show for each."],
        ["Make booking easy", "Offer a call button, a WhatsApp link and an appointment page. Different patients prefer different routes."],
        ["Keep timings and doctors up to date", "Out-of-date OP timings lose trust fast. Plan who on your team updates them."],
        ["Write for local search", "Use your town and district in titles and articles, and keep your Google Business Profile details the same as the website."],
      ],
    },
    faqs: [
      { q: "What should a hospital website include?", a: "At minimum: departments, doctor profiles with qualifications, OP timings, an emergency number, appointment booking or a call/WhatsApp option, facilities, location with directions, and contact details. The Rivaura Hospital website has all of these." },
      { q: "How long does a hospital website take to build?", a: "A hospital website like Rivaura's usually takes 4–8 weeks, depending on how many departments and doctors there are and how quickly photos and details are ready." },
      { q: "Can patients book appointments on the website?", a: "Yes. Rivaura uses an appointments page, a call button and WhatsApp. An online booking system can be added if your hospital needs one." },
      { q: "Do you build hospital websites outside Kerala?", a: "Yes. Ivoniz builds websites for hospitals and clinics in Kerala, across India and in the Gulf (UAE, Qatar, Saudi Arabia and Oman), working remotely from Kozhikode." },
    ],
    form: {
      heading: "Need a website for your hospital or clinic?",
      text: "Tell us your departments, roughly how many doctors, and how you take appointments. We reply with questions and a written quote.",
      props: {
        idPrefix: "cs-hosp", subject: "hospital website", leadType: "hospital_website", location: "case_study_rivaura_form",
        question: "What kind of practice?",
        messageHint: "Number of departments and doctors, how you take appointments, and your current website if any.",
        types: [{ id: "hospital", label: "Hospital" }, { id: "clinic", label: "Clinic / polyclinic" }, { id: "dental", label: "Dental clinic" }, { id: "other", label: "Lab / pharmacy / other" }],
      },
    },
    links: [
      { href: `${W}/hospital-website-development`, label: "Hospital website development" },
      { href: "/works/danthika-dental-zone", label: "Dental clinic website case study" },
      { href: "/digital-marketing/social-media-marketing", label: "Social media for hospitals" },
      { href: "/digital-marketing/seo-services/local-seo-services", label: "Local SEO services" },
    ],
    wa: "Hi Ivoniz, I saw the Rivaura Hospital website. I'd like a website for my hospital or clinic.",
  },

  /* ── 2. Jewellery ────────────────────────────────────────────── */
  "nizra-gold-and-diamonds": {
    seoTitle: "Jewellery Website Design: Nizra Gold and Diamonds",
    description: "Jewellery website design for Nizra Gold and Diamonds, Kondotty: collections, today's gold rate, showroom directions and WhatsApp enquiries.",
    h1: "Jewellery Website Design",
    outline: "for Nizra Gold and Diamonds",
    intro: "Nizra Gold and Diamonds is a jewellery showroom in Kondotty, Kerala. Ivoniz LLP designed and built its website to show the collections, publish the day's gold rate and bring customers to the showroom or to WhatsApp.",
    features: [
      { title: "Today's gold rate", text: "22K and 18K rates per gram and per 8 grams, shown at the top of the site. Many buyers check the rate before they visit." },
      { title: "Collection showcase", text: "Trending collections, diamond jewellery, wedding rings, gift items, gold coins and 22K jewellery, each with its own section." },
      { title: "Showroom visit", text: "A 'Visit our showroom' section with a Google Maps link, because most jewellery is still bought in person." },
      { title: "WhatsApp and call", text: "A WhatsApp link with a ready message and a tap-to-call customer care number on every page." },
      { title: "Customer reviews", text: "A section for what customers say, so first-time visitors can see others trust the showroom." },
      { title: "Instagram link", text: "New designs are posted on Instagram; the site links to it so visitors can see the latest pieces." },
    ],
    tips: {
      heading: "Planning a jewellery website?",
      intro: "Things that matter for a jewellery shop's website:",
      items: [
        ["Catalogue or online store?", "If customers buy in the showroom, a catalogue site with enquiry buttons is enough and costs less. If you want to sell online, you need an ecommerce store with payment, insurance and delivery planned."],
        ["Update the gold rate daily", "A stale rate looks careless. Decide who updates it, or connect it to a rate source."],
        ["Photograph every piece well", "Jewellery sells on detail. Good, consistent photos matter more than any design effect."],
        ["Make enquiry one tap away", "WhatsApp with the product name pre-filled is the easiest way for buyers to ask about a piece."],
        ["Show purity and certification", "Mention hallmarking and certification clearly. It answers the buyer's first question."],
      ],
    },
    faqs: [
      { q: "How much does a jewellery website cost?", a: "It depends on whether you need a catalogue site or a full online store, and how many products you have. We send a written quote after a short call about your shop." },
      { q: "Can a jewellery website show the daily gold rate?", a: "Yes. The Nizra Gold and Diamonds website shows 22K and 18K rates per gram and per 8 grams. It can be updated by the shop each day." },
      { q: "Should a jewellery shop sell online?", a: "Not always. Many showrooms use the website to show collections and bring customers in, and take enquiries on WhatsApp. Selling online adds payment, delivery and insurance work, so it's worth planning first." },
      { q: "Do you build jewellery websites in Dubai and the Gulf?", a: "Yes. We work with businesses in Kerala, India and the Gulf, and can build bilingual English and Arabic sites." },
    ],
    form: {
      heading: "Planning a website for your jewellery shop?",
      text: "Tell us about your showroom, how many collections you have, and whether you want to sell online. We reply with questions and a written quote.",
      props: {
        idPrefix: "cs-jewel", subject: "jewellery website", leadType: "jewellery_website", location: "case_study_nizra_form",
        question: "What do you need?",
        messageHint: "Your shop, number of collections or products, and whether you want online sales.",
        types: [{ id: "catalogue", label: "Catalogue website" }, { id: "store", label: "Online store" }, { id: "redesign", label: "Redesign" }, { id: "other", label: "Not sure yet" }],
      },
    },
    links: [
      { href: `${W}/catalogue-website-development`, label: "Catalogue website development" },
      { href: `${W}/ecommerce-website-development`, label: "Ecommerce website development" },
      { href: "/works/vnv-collections", label: "Online jewellery store case study" },
      { href: "/works/posh-palette", label: "Fashion retail website case study" },
      { href: "/digital-marketing/social-media-marketing/instagram-marketing-services", label: "Instagram marketing" },
    ],
    wa: "Hi Ivoniz, I saw the Nizra Gold and Diamonds website. I'd like a website for my jewellery shop.",
  },

  /* ── 3. Shopify Qatar ────────────────────────────────────────── */
  "gaming-qatar": {
    scope: {
      heading: "Gaming Qatar: delivered store scope",
      paras: [
        "Qatar; Shopify online store. Ivoniz set up and designed the store for gaming gear, accessories and digital vouchers.",
        "The delivered store includes English and Arabic, QAR pricing, a category menu, brand and best-seller sections, accounts, cart and checkout.",
        "The evidence here describes the website and delivered features. No sales, traffic or conversion results are claimed.",
      ],
      links: [
        ["Website and store development for Qatar businesses", "/website-development/website-development-company-qatar"],
        ["Explore the matching website development service", "/website-development"],
        ["Request a quote for a similar website", "#quote"],
      ],
    },
    seoTitle: "Shopify Store in Qatar: Gaming Qatar Case Study",
    description: "Gaming Qatar's Shopify store: QAR pricing, English and Arabic, dozens of product categories, cart and checkout. Built by Ivoniz LLP.",
    h1: "Shopify Store",
    outline: "for Gaming Qatar",
    intro: "Gaming Qatar sells gaming gear, phone accessories, gadgets and toys online in Qatar. Ivoniz LLP set up and designed its Shopify store with prices in Qatari riyal, English and Arabic, and a catalogue that covers dozens of product categories.",
    features: [
      { title: "Prices in QAR", text: "Every product is priced in Qatari riyal, with tax included and shipping worked out at checkout." },
      { title: "English and Arabic", text: "Shoppers can switch the store between English and Arabic." },
      { title: "Large category menu", text: "Gaming, phone cases, chargers, power banks, smart watches, home appliances, toys, TVs and more, grouped so shoppers can find things quickly." },
      { title: "Shop by brand and best sellers", text: "Home page sections for categories, brands and best sellers lead shoppers to products fast." },
      { title: "Cart, discount codes and accounts", text: "A slide-out cart, discount code field, and customer sign-in and registration." },
      { title: "Digital vouchers", text: "Apple and PlayStation digital vouchers sold alongside physical products." },
    ],
    tips: {
      heading: "Planning an online store in Qatar?",
      intro: "What to sort out before you launch a Shopify store in Qatar:",
      items: [
        ["Payment gateway first", "Check which payment providers work with Shopify for a Qatar business before you build. This decides how customers can pay."],
        ["Arabic matters", "Offer Arabic as well as English. Many shoppers in Qatar prefer it, and it helps you reach them."],
        ["Plan delivery and cash on delivery", "Decide delivery areas, charges and whether you accept cash on delivery, and state it clearly."],
        ["Organise categories early", "Stores with many products need a clear menu. Plan the category tree before uploading products."],
        ["Shopify or custom?", "Shopify is quicker to launch and easier to run. A custom store makes sense only when you need something Shopify can't do."],
      ],
    },
    faqs: [
      { q: "Can you build a Shopify store for a business in Qatar?", a: "Yes. Gaming Qatar is a Shopify store we set up and designed for Qatar, with QAR pricing and English and Arabic." },
      { q: "Does Shopify support Arabic?", a: "Yes. Shopify stores can show Arabic and English, as the Gaming Qatar store does." },
      { q: "Which payment gateway works with Shopify in Qatar?", a: "Options change over time and depend on your business licence. We check the current options for your business before building, so checkout works from day one." },
      { q: "Do you work with Qatar clients remotely?", a: "Yes. Our team is in Kozhikode, India, and works with Qatar clients over WhatsApp, calls and email." },
    ],
    form: {
      heading: "Planning a Shopify store in Qatar or the Gulf?",
      text: "Tell us what you sell, roughly how many products, and whether you need Arabic. We reply with questions and a written quote.",
      props: {
        idPrefix: "cs-shopify", subject: "Shopify store", leadType: "ecommerce_quote", location: "case_study_gaming_qatar_form",
        question: "What do you need?",
        messageHint: "What you sell, number of products, country, and whether you need Arabic.",
        types: [{ id: "shopify", label: "New Shopify store" }, { id: "migrate", label: "Move to Shopify" }, { id: "redesign", label: "Store redesign" }, { id: "other", label: "Not sure yet" }],
      },
    },
    links: [
      { href: `${W}/ecommerce-website-development/shopify-store-development-uae`, label: "Shopify store development" },
      { href: `${W}/website-development-company-qatar`, label: "Website development in Qatar" },
      { href: `${W}/arabic-website-development`, label: "Arabic and bilingual websites" },
      { href: "/blog/is-shopify-good-in-uae", label: "Is Shopify good for the Gulf?" },
    ],
    relatedSlugs: ["is-shopify-good-in-uae", "best-ecommerce-platform-uae"],
    wa: "Hi Ivoniz, I saw the Gaming Qatar Shopify store. I'd like an online store for my business.",
  },

  /* ── 4. Academy ──────────────────────────────────────────────── */
  edugems: {
    seoTitle: "Music Academy Website Design: EduGems Case Study",
    description: "Website design for EduGems, an art and music academy in Calicut: course finder, free-trial booking, brochure download and WhatsApp enquiries.",
    h1: "Music Academy Website Design",
    outline: "for EduGems",
    intro: "EduGems is an art and music academy in Calicut, Kerala. Ivoniz LLP designed and built its website so parents and students can find a course, book a free trial and contact the academy without waiting for a call back.",
    tips: {
      heading: "Planning a website for your academy or school?",
      intro: "What helps an academy, music school or dance school get enquiries online:",
      items: [
        ["List every course clearly", "Age group, level, duration and timing. Parents compare before they call."],
        ["Offer a free trial or demo class", "A trial booking form turns a visitor into a lead without a hard sell."],
        ["Show real classes", "Photos and videos of real students and teachers build more trust than stock images."],
        ["Make WhatsApp easy", "Most parents in Kerala and the Gulf prefer WhatsApp for questions."],
        ["Use your town in the text", "People search 'music class near me' or 'dance class in Calicut'. Mention where you are."],
      ],
    },
    faqs: [
      { q: "What should a music or dance academy website include?", a: "A course list with ages and timings, a free-trial or enquiry form, teacher profiles, photos or videos of classes, reviews, location and WhatsApp. The EduGems website has a course finder, free-trial booking and a brochure download." },
      { q: "Can students book a trial class online?", a: "Yes. The EduGems website has a free-trial booking form so parents can request a class directly." },
      { q: "How long does an academy website take?", a: "Usually 3–6 weeks, depending on the number of courses and how quickly photos and details are ready." },
      { q: "Do you build websites for schools and training institutes?", a: "Yes. We build websites for academies, schools and training institutes in Kerala and the Gulf." },
    ],
    form: {
      heading: "Need a website for your academy or school?",
      text: "Tell us what you teach, how many courses, and how students sign up today. We reply with questions and a written quote.",
      props: {
        idPrefix: "cs-edu", subject: "academy website", leadType: "education_website", location: "case_study_edugems_form",
        question: "What kind of institution?",
        messageHint: "What you teach, number of courses or branches, and how students enrol now.",
        types: [{ id: "academy", label: "Music / art / dance academy" }, { id: "school", label: "School" }, { id: "training", label: "Training institute" }, { id: "other", label: "Other" }],
      },
    },
    links: [
      { href: W, label: "Website development services" },
      { href: `${W}/best-website-development-company-in-calicut`, label: "Website development in Calicut" },
      { href: "/digital-marketing/social-media-marketing", label: "Social media marketing" },
    ],
    wa: "Hi Ivoniz, I saw the EduGems website. I'd like a website for my academy.",
  },

  /* ── 5. Dental ───────────────────────────────────────────────── */
  "danthika-dental-zone": {
    seoTitle: "Dental Clinic Website Design: Danthika Dental Zone",
    description: "Dental clinic website design for Danthika Dental Zone, Kondotty: treatment pages, team, smile transformations and WhatsApp appointment booking.",
    h1: "Dental Clinic Website Design",
    outline: "for Danthika Dental Zone",
    intro: "Danthika Dental Zone is a dental clinic in Kondotty, Malappuram. Ivoniz LLP designed and built its website so patients can read about each treatment, see the team and book an appointment by phone or WhatsApp.",
    features: [
      { title: "A page for each treatment", text: "Orthodontics, prosthodontics, paediatric dentistry, periodontics, oral surgery, root canal and more each have their own page." },
      { title: "Book on WhatsApp", text: "A WhatsApp button opens a ready message asking for an appointment, plus separate booking and enquiry phone numbers." },
      { title: "Opening hours on the page", text: "Clinic hours are shown on the home page, so patients know when to call." },
      { title: "Team and transformations", text: "Pages for the dental team and for treatment results, which help patients choose a clinic." },
      { title: "Dental tips and gallery", text: "A care-and-tips section and a gallery of the clinic." },
      { title: "Local search focus", text: "The title and main heading target 'dental clinic in Kondotty', the search patients actually make." },
    ],
    tips: {
      heading: "Planning a dental clinic website?",
      intro: "What makes a dental website bring in appointments:",
      items: [
        ["One page per treatment", "Patients search for aligners, implants or root canal, not 'dental clinic'. Separate pages let you appear for each."],
        ["WhatsApp booking", "A pre-filled WhatsApp message is the easiest way for patients to book."],
        ["Show the clinic and the team", "Real photos of the clinic and dentists reduce nervousness and build trust."],
        ["Follow advertising rules", "Before-and-after photos and claims should follow the dental council's rules on advertising. Check what is allowed."],
        ["Keep Google Business Profile in step", "Same name, phone, hours and address on the website and your Google listing."],
      ],
    },
    faqs: [
      { q: "What pages does a dental clinic website need?", a: "Home, treatments (one page each), team, contact with map, and an easy booking option. The Danthika website also has smile transformations, tips and a gallery." },
      { q: "Can patients book dental appointments on WhatsApp?", a: "Yes. Danthika's site has a WhatsApp button with a ready appointment message, plus booking phone numbers." },
      { q: "How long does a dental clinic website take?", a: "Usually 3–5 weeks, depending on the number of treatment pages and how soon photos are ready." },
    ],
    form: {
      heading: "Need a website for your dental clinic?",
      text: "Tell us your treatments, how many dentists, and how patients book today. We reply with questions and a written quote.",
      props: {
        idPrefix: "cs-dental", subject: "dental clinic website", leadType: "hospital_website", location: "case_study_danthika_form",
        question: "What kind of practice?",
        messageHint: "Treatments you offer, number of dentists or branches, and how patients book now.",
        types: [{ id: "dental", label: "Dental clinic" }, { id: "clinic", label: "Clinic / polyclinic" }, { id: "hospital", label: "Hospital" }, { id: "other", label: "Other" }],
      },
    },
    links: [
      { href: `${W}/hospital-website-development`, label: "Hospital and clinic websites" },
      { href: "/works/rivaura-hospital", label: "Hospital website case study" },
      { href: "/digital-marketing/seo-services/local-seo-services", label: "Local SEO services" },
    ],
    wa: "Hi Ivoniz, I saw the Danthika Dental Zone website. I'd like a website for my dental clinic.",
  },

  /* ── 6. Saudi Arabia ─────────────────────────────────────────── */
  "technical-trade-co": {
    scope: {
      heading: "Technical Trade Co.: delivered catalogue scope",
      paras: [
        "Al Khobar, Saudi Arabia; semi-dynamic website built with Next.js and React. Ivoniz designed and built the supplier catalogue.",
        "The delivered website includes category and brand pages, certifications, a company profile download, quote contacts and a careers page.",
        "The evidence here describes the website and delivered features. No sales, traffic or conversion results are claimed.",
      ],
      links: [
        ["Catalogue and company websites for Saudi businesses", "/website-development/website-development-company-saudi-arabia"],
        ["Explore the matching website development service", "/website-development"],
        ["Request a quote for a similar website", "#quote"],
      ],
    },
    seoTitle: "Website Design in Saudi Arabia: Technical Trade Co.",
    description: "Website for Technical Trade Co., a telecom and IT products supplier in Al Khobar, Saudi Arabia: product catalogue by brand, certifications and RFQ contact.",
    h1: "Website Design in Saudi Arabia",
    outline: "for Technical Trade Co.",
    intro: "Technical Trade Co. supplies telecom, IT, security and industrial products in Al Khobar, Saudi Arabia. Ivoniz LLP designed and built its website as a product catalogue that procurement teams can browse by category and brand, with certifications and a company profile download.",
    features: [
      { title: "Catalogue by category and brand", text: "Product groups such as industrial active components, telecom OSP/ISP materials, communication and IT, security and access control, and PAGA systems, each with its brands and products." },
      { title: "Brand pages", text: "Products grouped under the brands the company supplies, which is how buyers often search." },
      { title: "Certifications page", text: "ISO certifications shown on their own page and in the header, which matters to corporate and government buyers." },
      { title: "Company profile download", text: "A 'Download profile' button for buyers who need a PDF for vendor registration." },
      { title: "Contact for quotes", text: "Sales email and phone at the top of every page, and a map to the Al Khobar office." },
      { title: "Careers page", text: "A careers section for hiring." },
    ],
    tips: {
      heading: "Planning a B2B website in Saudi Arabia?",
      intro: "What B2B buyers in Saudi Arabia look for on a supplier's website:",
      items: [
        ["A searchable product catalogue", "Procurement teams want product names, models and brands. A catalogue beats a brochure-style site."],
        ["Certifications and approvals up front", "ISO certificates and vendor approvals answer the first question a buyer asks."],
        ["A downloadable company profile", "Many buyers need a PDF profile for vendor registration."],
        ["Arabic and English", "English works for most B2B buyers, but an Arabic version helps with government and local buyers."],
        ["A clear request-for-quote path", "Make it easy to send an enquiry with product codes and quantities."],
      ],
    },
    faqs: [
      { q: "Do you build websites for companies in Saudi Arabia?", a: "Yes. Technical Trade Co. in Al Khobar is one of our Saudi clients. We work remotely from Kozhikode, India, over WhatsApp, calls and email." },
      { q: "Can a supplier website show hundreds of products without an online store?", a: "Yes. A catalogue website lists products by category and brand with enquiry buttons, without online payment. Technical Trade's site works this way." },
      { q: "Can you build the website in Arabic?", a: "Yes. We build English, Arabic and bilingual websites with proper right-to-left layout." },
    ],
    form: {
      heading: "Need a website for your company in Saudi Arabia?",
      text: "Tell us what you supply, how many products, and whether you need Arabic. We reply with questions and a written quote.",
      props: {
        idPrefix: "cs-ksa", subject: "company website in Saudi Arabia", leadType: "website_quote", location: "case_study_techtrade_form",
        question: "What do you need?",
        messageHint: "Your company, products or services, number of products, and whether you need Arabic.",
        types: [{ id: "catalogue", label: "Product catalogue site" }, { id: "corporate", label: "Company website" }, { id: "store", label: "Online store" }, { id: "other", label: "Not sure yet" }],
      },
    },
    links: [
      { href: `${W}/website-development-company-saudi-arabia`, label: "Website development in Saudi Arabia" },
      { href: `${W}/catalogue-website-development`, label: "Catalogue website development" },
      { href: `${W}/arabic-website-development`, label: "Arabic and bilingual websites" },
      { href: "/blog/website-for-saudi-arabia-qatar-gcc", label: "Websites for Saudi, Qatar and the GCC" },
    ],
    relatedSlugs: ["website-for-saudi-arabia-qatar-gcc"],
    wa: "Hi Ivoniz, I saw the Technical Trade Co. website. I'd like a website for my company in Saudi Arabia.",
  },

  /* ── 7. Export ───────────────────────────────────────────────── */
  "opiz-global": {
    seoTitle: "Export Company Website Design: Opiz Global",
    description: "Website for Opiz Global LLP, an agro-food exporter in Calicut: export process, quality checks, products, FAQs and an Arabic version for buyers.",
    h1: "Export Company Website Design",
    outline: "for Opiz Global",
    intro: "Opiz Global LLP is an agro-food export and logistics company in Calicut, Kerala, shipping to Asia, Europe and the Middle East. Ivoniz LLP designed and built its website to explain the export process to overseas buyers and take enquiries, in English and Arabic.",
    features: [
      { title: "Export process explained", text: "Farm sourcing, quality check, packaging and shipping set out step by step, so buyers know what to expect." },
      { title: "Quality and compliance", text: "Cleaning and grading, hygienic processing, lab testing, moisture control and export packaging each explained." },
      { title: "Products, services and industries", text: "Separate sections for the products exported, the logistics services offered and the industries served." },
      { title: "Arabic version", text: "An Arabic option for buyers in the Middle East." },
      { title: "Common questions", text: "An FAQ section answering buyers' usual questions before they get in touch." },
      { title: "WhatsApp, email and Instagram", text: "Contact options that suit overseas buyers, including WhatsApp." },
    ],
    tips: {
      heading: "Planning a website for an export business?",
      intro: "What overseas buyers look for on an exporter's website:",
      items: [
        ["Show your process", "Buyers want to know how you source, check, pack and ship. Explain it plainly."],
        ["List certifications", "Food safety and export registrations answer buyers' first questions."],
        ["Write for your target markets", "If you sell to the Gulf, an Arabic version helps."],
        ["Give product specifications", "Grades, packing sizes and minimum order quantities save back-and-forth emails."],
        ["Make enquiries easy across time zones", "WhatsApp and a clear enquiry form work better than a phone number alone."],
      ],
    },
    faqs: [
      { q: "What should an export company website include?", a: "Products with specifications, your export process, quality and certification details, markets served, FAQs, and easy contact options. Opiz Global's site covers all of these, with an Arabic version." },
      { q: "Can you build an export website in English and Arabic?", a: "Yes. We build bilingual English and Arabic websites with right-to-left layout." },
      { q: "Do you build websites for export companies outside Kerala?", a: "Yes. We work with businesses across India and the Gulf." },
    ],
    form: {
      heading: "Need a website for your export business?",
      text: "Tell us what you export, your target markets, and whether you need Arabic. We reply with questions and a written quote.",
      props: {
        idPrefix: "cs-export", subject: "export company website", leadType: "website_quote", location: "case_study_opiz_form",
        question: "What do you need?",
        messageHint: "Products you export, target countries, and whether you need Arabic.",
        types: [{ id: "corporate", label: "Company website" }, { id: "catalogue", label: "Product catalogue" }, { id: "bilingual", label: "English + Arabic site" }, { id: "other", label: "Not sure yet" }],
      },
    },
    links: [
      { href: `${W}/catalogue-website-development`, label: "Catalogue website development" },
      { href: `${W}/arabic-website-development`, label: "Arabic and bilingual websites" },
      { href: `${W}/best-website-development-company-in-calicut`, label: "Website development in Calicut" },
    ],
    wa: "Hi Ivoniz, I saw the Opiz Global website. I'd like a website for my export business.",
  },

  /* ── 8. UAE water trading ────────────────────────────────────── */
  "sky-pure-water": {
    seoTitle: "Water Delivery Website Dubai: Sky Pure Water",
    description: "Website for Sky Pure Water Trading LLC in Dubai: products, services, brochure download, gallery and WhatsApp orders for drinking water delivery.",
    h1: "Water Delivery Company Website",
    outline: "for Sky Pure Water, Dubai",
    intro: "Sky Pure Water Trading LLC delivers drinking water in the UAE from Al Qusais, Dubai. Ivoniz LLP designed and built its website so homes and offices can see the products and order quickly by phone or WhatsApp.",
    features: [
      { title: "Products at a glance", text: "5-gallon bottles, 200 ml cups and 200 ml bottles listed on their own page." },
      { title: "WhatsApp ordering", text: "A WhatsApp button with a ready message and a separate WhatsApp number for orders." },
      { title: "Brochure download", text: "A downloadable brochure for offices and businesses comparing suppliers." },
      { title: "Services and gallery", text: "Pages for services and photos." },
      { title: "Full contact details", text: "Dubai address, sales and info emails, landline and WhatsApp in the footer of every page." },
    ],
    tips: {
      heading: "Planning a website for a trading or delivery business in the UAE?",
      intro: "What helps a UAE trading or delivery company get orders online:",
      items: [
        ["WhatsApp first", "Most repeat orders in the UAE come through WhatsApp. Make it the main button."],
        ["List products with sizes", "Customers want to see what they can order before they message."],
        ["A brochure for B2B buyers", "Offices often need a PDF to share internally."],
        ["Match your trade licence name", "Use the same company name on the website, Google listing and invoices."],
        ["Add Arabic when you can", "An Arabic version helps you reach more customers."],
      ],
    },
    faqs: [
      { q: "Do you build websites for trading companies in Dubai?", a: "Yes. Sky Pure Water and Elnyca Solutions in Dubai are among our UAE clients. We work remotely from Kozhikode, India." },
      { q: "Can customers order on WhatsApp from the website?", a: "Yes. Sky Pure Water's site opens WhatsApp with a ready message, which is how many UAE customers prefer to order." },
      { q: "Do you quote in AED?", a: "Yes. We send written quotes in AED for UAE clients." },
    ],
    form: {
      heading: "Need a website for your UAE business?",
      text: "Tell us what you sell or deliver and how customers order today. We reply with questions and a written quote in AED.",
      props: {
        idPrefix: "cs-uae-water", subject: "company website in the UAE", leadType: "website_quote", location: "case_study_skypure_form",
        question: "What do you need?",
        messageHint: "Your business, products or services, and how customers order now.",
        types: [{ id: "corporate", label: "Company website" }, { id: "catalogue", label: "Product catalogue" }, { id: "store", label: "Online store" }, { id: "other", label: "Not sure yet" }],
      },
    },
    links: [
      { href: `${W}/website-development-company-dubai`, label: "Website development in Dubai" },
      { href: `${W}/web-development-company-uae`, label: "Web development in the UAE" },
      { href: "/blog/website-development-cost-dubai-uae", label: "Website cost in Dubai and the UAE" },
    ],
    relatedSlugs: ["website-development-cost-dubai-uae"],
    wa: "Hi Ivoniz, I saw the Sky Pure Water website. I'd like a website for my UAE business.",
  },

  /* ── 9. UAE general trading ──────────────────────────────────── */
  "elnyca-solutions": {
    scope: {
      heading: "Elnyca Solutions: delivered trading website scope",
      paras: [
        "Dubai, UAE; semi-dynamic website built with Next.js and React. Ivoniz designed and built the website for Elnyca Solutions General Trading LLC.",
        "The delivered website separates procurement, cybersecurity, IT and trading into business-line pages, with industry sections and departmental email, WhatsApp and map contacts.",
        "The evidence here describes the website and delivered features. No sales, traffic or conversion results are claimed.",
      ],
      links: [
        ["Website development for Dubai trading businesses", "/website-development/website-development-company-dubai"],
        ["Explore the matching website development service", "/website-development"],
        ["Request a quote for a similar website", "#quote"],
      ],
    },
    seoTitle: "Trading Company Website, Dubai: Elnyca Solutions",
    description: "Website for Elnyca Solutions General Trading LLC, Dubai: procurement, IT and cybersecurity, general trading and industries served, in one clear structure.",
    h1: "Trading Company Website",
    outline: "for Elnyca Solutions, Dubai",
    intro: "Elnyca Solutions General Trading LLC is a Dubai company working in procurement, IT and cybersecurity, and general trading for government and enterprise clients. Ivoniz LLP designed and built its website to present several business lines under one brand, each with its own pages.",
    features: [
      { title: "One page per business line", text: "Defense and procurement, cybersecurity, IT and technology, and general trading each have their own section and sub-pages." },
      { title: "Industries served", text: "Pages for defence, government, aerospace and IT clients, so each type of buyer finds what applies to them." },
      { title: "Logistics cycle", text: "Import and export, wholesale, retail and warehousing explained in one section." },
      { title: "Chairman's message and capabilities", text: "About pages that give buyers the background they need before a tender." },
      { title: "Separate contact emails", text: "General, procurement and accounts emails, plus WhatsApp and a map." },
    ],
    tips: {
      heading: "Planning a website for a general trading company?",
      intro: "What works for UAE general trading companies with several business lines:",
      items: [
        ["Separate each line of business", "A page per business line helps buyers and Google understand what you do."],
        ["Show who you serve", "Industry pages let government, corporate and retail buyers each find their part."],
        ["Give the right contact for each enquiry", "Separate procurement, sales and accounts contacts save time."],
        ["Keep it professional and fast", "Corporate buyers judge credibility quickly. Clean design and fast loading matter."],
      ],
    },
    faqs: [
      { q: "Do you build websites for general trading companies in the UAE?", a: "Yes. Elnyca Solutions General Trading LLC in Dubai is one of our clients. We work remotely from Kozhikode, India, and quote in AED." },
      { q: "How do you structure a website for a company with several business lines?", a: "We give each business line its own section and pages, add industry pages for different buyers, and keep one consistent brand across them, as on the Elnyca website." },
    ],
    form: {
      heading: "Need a website for your trading company?",
      text: "Tell us your business lines and who your buyers are. We reply with questions and a written quote in AED.",
      props: {
        idPrefix: "cs-uae-trade", subject: "trading company website", leadType: "website_quote", location: "case_study_elnyca_form",
        question: "What do you need?",
        messageHint: "Your business lines, main buyers, and whether you need Arabic.",
        types: [{ id: "corporate", label: "Company website" }, { id: "catalogue", label: "Product catalogue" }, { id: "redesign", label: "Redesign" }, { id: "other", label: "Not sure yet" }],
      },
    },
    links: [
      { href: `${W}/website-development-company-dubai`, label: "Website development in Dubai" },
      { href: `${W}/web-development-company-uae`, label: "Web development in the UAE" },
      { href: "/blog/dubai-company-website-checklist", label: "Dubai company website checklist" },
    ],
    relatedSlugs: ["dubai-company-website-checklist"],
    wa: "Hi Ivoniz, I saw the Elnyca Solutions website. I'd like a website for my trading company.",
  },

  /* ── 10. UAE business setup (Sharjah) ───────────────────────── */
  capitalcore: {
    scope: {
      heading: "CapitalCore: delivered company website scope",
      paras: [
        "Sharjah, UAE; business setup consultancy website. Ivoniz designed and built the website for CapitalCore Business Solutions.",
        "The delivered website explains company setup packages and services and includes a blog and direct phone, email and WhatsApp contact paths.",
        "The evidence here describes the website and delivered features. No sales, traffic or conversion results are claimed.",
      ],
      links: [
        ["Website development for UAE service businesses", "/website-development/web-development-company-uae"],
        ["Explore the matching website development service", "/website-development"],
        ["Request a quote for a similar website", "#quote"],
      ],
    },
    seoTitle: "Business Setup Consultant Website: CapitalCore, UAE",
    description: "Website for CapitalCore Business Solutions, Sharjah: business setup packages, company formation, banking support and a blog for UAE founders.",
    h1: "Business Setup Consultant Website",
    outline: "for CapitalCore, UAE",
    intro: "CapitalCore Business Solutions helps founders set up companies in the UAE, from Sharjah Publishing City Free Zone. Ivoniz LLP designed and built its website to explain setup packages and services and to bring enquiries by phone, email and WhatsApp.",
    features: [
      { title: "Setup packages", text: "A packages page so founders can see the options before they get in touch." },
      { title: "Service sections", text: "Company formation, compliance, banking support and global expansion explained in turn." },
      { title: "Blog", text: "A blog for articles that answer founders' questions about setting up in the UAE." },
      { title: "Two phone numbers and WhatsApp", text: "Direct numbers, email and WhatsApp on every page, plus directions to the office." },
    ],
    tips: {
      heading: "Planning a website for a business setup consultancy?",
      intro: "What helps a UAE business setup firm win enquiries online:",
      items: [
        ["Explain the process step by step", "Founders search 'how to set up a company in Dubai'. A clear guide earns trust and search traffic."],
        ["Show packages, not just services", "Even indicative packages help founders compare."],
        ["Answer free zone vs mainland", "It's the first question most founders have."],
        ["Arabic and English", "An Arabic version helps with local clients and partners."],
        ["Publish guides regularly", "A blog answering real questions brings in founders at the research stage."],
      ],
    },
    faqs: [
      { q: "Do you build websites for business setup consultants in the UAE?", a: "Yes. CapitalCore in Sharjah and Docview Business Services in Dubai are both our clients." },
      { q: "Can the website include a blog?", a: "Yes. CapitalCore's website has a blog so the team can publish guides for founders." },
    ],
    form: {
      heading: "Need a website for your consultancy?",
      text: "Tell us your services, your target clients and whether you need Arabic. We reply with questions and a written quote in AED.",
      props: {
        idPrefix: "cs-uae-setup", subject: "consultancy website", leadType: "website_quote", location: "case_study_capitalcore_form",
        question: "What do you need?",
        messageHint: "Your services, target clients, and whether you need Arabic or a blog.",
        types: [{ id: "corporate", label: "Company website" }, { id: "redesign", label: "Redesign" }, { id: "seo", label: "Website + SEO" }, { id: "other", label: "Not sure yet" }],
      },
    },
    links: [
      { href: `${W}/website-development-company-dubai`, label: "Website development in Dubai" },
      { href: "/works/docview-business-services", label: "Docview business setup website" },
      { href: "/digital-marketing/seo-services/seo-services-dubai", label: "SEO services in Dubai" },
    ],
    wa: "Hi Ivoniz, I saw the CapitalCore website. I'd like a website for my consultancy.",
  },

  /* ── 11. UAE business setup (Dubai) ─────────────────────────── */
  "docview-business-services": {
    scope: {
      heading: "DocView: delivered service website scope",
      paras: [
        "Al Qusais, Dubai; semi-dynamic business setup website. Ivoniz designed and built the site for the consultancy.",
        "The delivered website includes individual service pages, a company-formation guide, founder FAQs, an Arabic version and opening-hours and location information.",
        "The evidence here describes the website and delivered features. No sales, traffic or conversion results are claimed.",
      ],
      links: [
        ["Website design and development for Dubai businesses", "/website-development/website-development-company-dubai"],
        ["Explore the matching website development service", "/website-development"],
        ["Request a quote for a similar website", "#quote"],
      ],
    },
    seoTitle: "Business Setup Website Design, Dubai: DocView",
    description: "Website for DocView Business Setup in Dubai: step-by-step setup guide, service pages for visas, tax and PRO work, FAQs and an Arabic version.",
    h1: "Business Setup Website Design",
    outline: "for DocView, Dubai",
    intro: "DocView Business Setup is a consultancy in Al Qusais, Dubai, helping founders with company formation, visas, tax, documentation and government services. Ivoniz LLP designed and built its website around the questions founders ask, with a page for each service and an Arabic version.",
    features: [
      { title: "How to start a business in Dubai", text: "A step-by-step guide from choosing a jurisdiction to opening a bank account, right on the home page." },
      { title: "A page per service", text: "Company formation, visas, corporate tax, documentation, government services and insurance each have their own page." },
      { title: "Packages and industries", text: "Business setup packages, industries served and a 'why choose us' page." },
      { title: "FAQs on business setup", text: "Common founder questions answered on the page." },
      { title: "Arabic version", text: "An Arabic option for clients who prefer it." },
      { title: "Office hours and directions", text: "Opening hours, address near Al Nahda Metro and map links." },
    ],
    tips: {
      heading: "Planning a website for a Dubai consultancy?",
      intro: "What helps a Dubai service business turn searches into enquiries:",
      items: [
        ["Lead with the founder's question", "'How to start a business in Dubai' is searched more than any company name."],
        ["One page per service", "Visas, tax and PRO services are searched separately. Give each a page."],
        ["Show hours and location", "Walk-in clients want to know when and where."],
        ["Offer Arabic", "It widens your reach in the UAE."],
      ],
    },
    faqs: [
      { q: "Do you build websites for consultancies in Dubai?", a: "Yes. DocView in Dubai and CapitalCore in Sharjah are both business setup clients of ours." },
      { q: "Can you build an English and Arabic website?", a: "Yes. DocView's site has an Arabic version. We build bilingual sites with proper right-to-left layout." },
    ],
    form: {
      heading: "Need a website for your Dubai business?",
      text: "Tell us your services and who your clients are. We reply with questions and a written quote in AED.",
      props: {
        idPrefix: "cs-uae-docview", subject: "company website in Dubai", leadType: "website_quote", location: "case_study_docview_form",
        question: "What do you need?",
        messageHint: "Your services, target clients, and whether you need Arabic.",
        types: [{ id: "corporate", label: "Company website" }, { id: "bilingual", label: "English + Arabic site" }, { id: "redesign", label: "Redesign" }, { id: "other", label: "Not sure yet" }],
      },
    },
    links: [
      { href: `${W}/website-development-company-dubai`, label: "Website development in Dubai" },
      { href: `${W}/arabic-website-development`, label: "Arabic and bilingual websites" },
      { href: "/works/capitalcore", label: "CapitalCore business setup website" },
    ],
    wa: "Hi Ivoniz, I saw the DocView website. I'd like a website for my Dubai business.",
  },

  /* ── 12. Bag shop ────────────────────────────────────────────── */
  "posh-palette": {
    seoTitle: "Bag Shop Website Design: Posh Palette, Calicut",
    description: "Website for Posh Palette, a bag shop in Calicut: collection showcase, customer reviews, FAQs, store directions and WhatsApp enquiries.",
    h1: "Bag Shop Website Design",
    outline: "for Posh Palette",
    intro: "Posh Palette is a bag shop on Mavoor Road, Calicut, selling ladies' handbags, imported bags, leather goods, luggage and wallets. Ivoniz LLP designed and built its website to show the collection and bring shoppers to the store or to WhatsApp.",
    features: [
      { title: "Video-led home page", text: "A background video of the collection sets the tone as soon as the page opens." },
      { title: "Collection sneak peek", text: "Totes, clutches, backpacks, satchels, crossbody bags and luggage shown in a scrolling showcase." },
      { title: "Customer reviews", text: "Reviews from verified buyers on the home page." },
      { title: "FAQ for local search", text: "Questions such as 'What is the best bag shop in Calicut?' answered on the page." },
      { title: "Store directions and WhatsApp", text: "Google Maps directions, phone and WhatsApp, plus shipping and return policy pages." },
    ],
    tips: {
      heading: "Planning a website for your shop?",
      intro: "What helps a fashion or accessories shop get customers from its website:",
      items: [
        ["Show the products well", "Good photos and video sell more than long text."],
        ["Answer local searches", "Use your town in the title and FAQs, as Posh Palette does for Calicut."],
        ["Showroom or online store?", "Start with a showcase and WhatsApp enquiries; add online checkout when you're ready to ship."],
        ["Publish shipping and returns", "If you sell or ship, clear policies build trust."],
      ],
    },
    faqs: [
      { q: "Should a local shop have a website if it already has Instagram?", a: "Yes. Instagram shows new stock, but a website appears in Google searches like 'bag shop in Calicut' and gives directions, hours and contact in one place." },
      { q: "Can the website take orders?", a: "Yes. A shop website can start with WhatsApp enquiries and later add a full online store with payment and delivery." },
    ],
    form: {
      heading: "Need a website for your shop?",
      text: "Tell us what you sell and whether you want online orders. We reply with questions and a written quote.",
      props: {
        idPrefix: "cs-shop", subject: "shop website", leadType: "ecommerce_quote", location: "case_study_posh_form",
        question: "What do you need?",
        messageHint: "What you sell, number of products, and whether you want online orders.",
        types: [{ id: "showcase", label: "Showcase website" }, { id: "store", label: "Online store" }, { id: "redesign", label: "Redesign" }, { id: "other", label: "Not sure yet" }],
      },
    },
    links: [
      { href: `${W}/ecommerce-website-development`, label: "Ecommerce website development" },
      { href: "/works/arlocks-gents-wear", label: "Men's clothing shop website" },
      { href: `${W}/best-website-development-company-in-calicut`, label: "Website development in Calicut" },
    ],
    wa: "Hi Ivoniz, I saw the Posh Palette website. I'd like a website for my shop.",
  },

  /* ── 13. Men's clothing ──────────────────────────────────────── */
  "arlocks-gents-wear": {
    seoTitle: "Clothing Shop Website Design: Arlocks Gents Wear",
    description: "Website for Arlocks Gents Wear, a men's clothing shop in Kooriyad, Kerala: collections, offers, WhatsApp enquiries and store contact.",
    h1: "Clothing Shop Website Design",
    outline: "for Arlocks Gents Wear",
    intro: "Arlocks Gents Wear is a men's clothing shop in Kooriyad, Kerala. Ivoniz LLP designed and built its website to show the collections and current offers and to bring enquiries on WhatsApp.",
    features: [
      { title: "Collections by category", text: "Formal pants, formal shirts, outerwear, casual wear, denims, T-shirts, footwear and accessories." },
      { title: "Offers bar", text: "Current offers shown at the top of the site." },
      { title: "WhatsApp enquiry", text: "A WhatsApp button with a message asking about products, price and availability." },
      { title: "Contact and Instagram", text: "Two phone numbers, email and the shop's Instagram." },
    ],
    tips: {
      heading: "Planning a website for a clothing store?",
      intro: "What works for clothing shops online:",
      items: [
        ["Group by category", "Shoppers look for shirts, pants or footwear, not 'collections'."],
        ["Keep offers current", "Remove expired offers promptly."],
        ["WhatsApp with the product name", "Make it easy to ask about a specific item."],
        ["Plan sizes before going online", "If you add online sales, size charts and exchange policies are essential."],
      ],
    },
    faqs: [
      { q: "Can a clothing shop website show offers?", a: "Yes. Arlocks shows its current offers at the top of every page, and the shop can change them." },
      { q: "Do you build ecommerce stores for clothing brands?", a: "Yes. We build showcase sites with WhatsApp enquiries and full online stores with sizes, payment and delivery." },
    ],
    form: {
      heading: "Need a website for your clothing store?",
      text: "Tell us what you sell and whether you want online orders. We reply with questions and a written quote.",
      props: {
        idPrefix: "cs-cloth", subject: "clothing store website", leadType: "ecommerce_quote", location: "case_study_arlocks_form",
        question: "What do you need?",
        messageHint: "What you sell, number of products, and whether you want online orders.",
        types: [{ id: "showcase", label: "Showcase website" }, { id: "store", label: "Online store" }, { id: "redesign", label: "Redesign" }, { id: "other", label: "Not sure yet" }],
      },
    },
    links: [
      { href: `${W}/ecommerce-website-development`, label: "Ecommerce website development" },
      { href: "/works/posh-palette", label: "Bag shop website case study" },
      { href: `${W}/website-development-company-in-malappuram`, label: "Website development in Malappuram" },
    ],
    wa: "Hi Ivoniz, I saw the Arlocks Gents Wear website. I'd like a website for my clothing store.",
  },

  /* ── 14. Manufacturing ───────────────────────────────────────── */
  "feraro-international": {
    seoTitle: "Steel Doors and Windows Website: Feraro",
    description: "Website for Feraro International, a steel windows and doors brand, designed and built by Ivoniz LLP as a product showcase for buyers and builders.",
    h1: "Manufacturer Website",
    outline: "for Feraro International",
    intro: "Feraro International makes steel windows and doors. Ivoniz LLP designed and built its website as a product showcase for homeowners, builders and architects.",
    tips: {
      heading: "Planning a website for a manufacturer?",
      intro: "What builders and buyers look for on a manufacturer's website:",
      items: [
        ["Product range with specifications", "Sizes, finishes and materials, so buyers can shortlist before they call."],
        ["Project photos", "Installed products in real buildings sell better than renders."],
        ["Dealer or enquiry path", "Make it clear how to buy: direct, through dealers, or on order."],
        ["Downloadable catalogue", "Architects and contractors often need a PDF."],
      ],
    },
    faqs: [
      { q: "Do you build websites for manufacturers?", a: "Yes. We build product showcase and catalogue websites for manufacturers and suppliers in India and the Gulf." },
    ],
    form: {
      heading: "Need a website for your products?",
      text: "Tell us what you make, how many products, and who buys them. We reply with questions and a written quote.",
      props: {
        idPrefix: "cs-mfg", subject: "manufacturer website", leadType: "website_quote", location: "case_study_feraro_form",
        question: "What do you need?",
        messageHint: "What you make, number of products, and who your buyers are.",
        types: [{ id: "catalogue", label: "Product catalogue" }, { id: "corporate", label: "Company website" }, { id: "redesign", label: "Redesign" }, { id: "other", label: "Not sure yet" }],
      },
    },
    links: [
      { href: `${W}/catalogue-website-development`, label: "Catalogue website development" },
      { href: "/works/technical-trade-co", label: "B2B catalogue website case study" },
    ],
    wa: "Hi Ivoniz, I saw the Feraro International website. I'd like a website for my products.",
  },
};

export const caseStudyFor = (slug) => CASE_STUDIES[slug] || null;

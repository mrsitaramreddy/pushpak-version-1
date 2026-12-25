# PUSHPAK Marketplace

A small, responsive website demo for the PUSHPAK marketplace idea. It is written in plain HTML, CSS, and JavaScript so the files are easy to open and read.

## Open the website

1. Keep the folder structure together.
2. Open `index.html` in a modern browser.
3. Use the **Demo role** menu to switch the sample view between Buyer, Seller, Transporter, and Admin.

There is no Node.js install, build command, or package download. Product photos load from Unsplash URLs, so those photos need an internet connection. Demo edits are saved only in this browser using local storage; no account or server is involved.

## Folder contents

```text
pushpak-marketplace/
├── index.html                 Main page and page sections
├── css/
│   └── styles.css             Colours, layout, and mobile styles
├── js/
│   ├── data.js                Sample products, vehicles, orders, and categories
│   └── app.js                 Search, cart, seller, transport, review, and admin demo actions
├── README.md                  How to open and understand this folder
└── REQUIREMENTS.md            PUSHPAK feature checklist and live-service gaps
```

## What you can try

- **Marketplace:** search or sort sample listings, filter all eight categories, save a product, and add minimum-order lots to the cart.
- **Buyer order:** the cart shows the indicative goods value and a ₹10 PUSHPAK fee for each different product line. It does not charge money. Goods payment is shown as a direct buyer–seller arrangement.
- **Seller dashboard:** add and edit listings, change stock, and review a sample profile. Seller listings have no fee in this model.
- **Transport:** optionally find an active sample vehicle by load weight and a 10, 25, 50, or 100 km radius. The demo uses simple capacity and distance rules. A request can move through request, transporter acceptance, and buyer confirmation.
- **Transporter:** add a sample vehicle. A sample ₹100/month activation control is available for one approved vehicle; it changes only the demo data and collects no fee.
- **Return loads:** add a sample backhaul route to the board.
- **Reviews:** mark an order completed, then submit one sample review in each direction: buyer to seller and seller to buyer.
- **Admin:** review sample seller/transporter entries and see sample activity totals.

## Where to change sample products

Open `js/data.js`. Each product has a name, category, seller, location, price, unit, minimum order, stock amount, and photo URL. The first product is the example seller’s listing in the Seller dashboard. Newly-created listings and edits stay in this browser until its demo storage is cleared.

The cart treats one product listing as one fee line. Adding more lots of the same listing does not add another ₹10 platform fee in this demo.

## Before using this for real customers

This folder is a front-end demo. It is not a production marketplace and does not provide real sign-in, private document storage, payment processing, live order records, protected contact exchange, map data, notifications, or secure admin access. Do not enter real phone numbers, identity documents, bank information, or payment details into the demo.

The next implementation needs a backend, database, private file storage, and a real permission model. The full checklist is in [REQUIREMENTS.md](REQUIREMENTS.md).

### Important launch checks for India

- **Food listings:** FSSAI’s order dated 18 March 2026 says e-commerce entities that list food businesses or food products and facilitate orders or transactions on their website require a central FSSAI licence. PUSHPAK should confirm how that applies to its final operating model before enabling food orders. [FSSAI order](https://www.fssai.gov.in/upload/advisories/2026/03/69baca7e9787aCompliance%20Obligation%20ONDC%20Model.pdf)
- **Transport verification:** official MoRTH guidance lists transport documents such as vehicle registration, insurance, fitness, permit, driving licence, and pollution-under-check certificate as documents that can be produced in physical or electronic form when required. Confirm the exact checks needed for the vehicles and states PUSHPAK serves. [MoRTH advisory](https://mparivahan.parivahan.gov.in/docs/Advisory3-19-11-18.pdf)
- **GST and fees:** whether GST, e-commerce reporting, or tax collection rules apply depends on PUSHPAK’s role and who collects the goods consideration. Review the final payment flow with a qualified CA and the current CBIC guidance before launch. [CBIC GST FAQs](https://cbic-gst.gov.in/sectoral-faq.html)
- **Seller and buyer checks:** identity and business-document requirements depend on the goods, seller type, state, and operating model. Decide the minimum checks with qualified local advice; collect only what is needed and keep documents private.

The references above are starting points, not a legal clearance for the project.

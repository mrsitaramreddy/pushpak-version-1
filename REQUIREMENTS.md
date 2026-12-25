# PUSHPAK feature checklist

This checklist separates the visible website demo from the work needed to operate it with real buyers, sellers, and transporters.

## Product idea

PUSHPAK is a business marketplace for products such as farm goods, groceries, construction supplies, textiles, industrial materials, electronics, and home products. Sellers can publish and update stock for free. Buyers can search listings, order minimum quantities, and then deal directly with sellers for the goods payment. Transport is optional.

## Included in this folder

| Requirement | What the demo shows |
|---|---|
| Eight product categories | Agriculture and grains; fruits and vegetables; food and grocery; construction materials; textiles and clothing; industrial and raw materials; electronics and electricals; furniture and home products. |
| Useful product photos | Sample listing images and a harvest hero photo, loaded from remote image URLs. |
| Buyer marketplace | Search, category filters, sorting, saved products, sample stock, seller name/location, price, and minimum order. |
| Buyer cart | Minimum-order lots, indicative goods value, and ₹10 per different product listing in the fee summary. |
| Seller listing | Add and edit a listing, set a photo URL, price, minimum order, stock, and location. The sample seller listing fee is ₹0. |
| Seller stock management | Increase or decrease stock and update product information. |
| Buyer/seller orders | Sample order creation and a delivered state for the review flow. The demo never takes payment or exposes real phone numbers. |
| Optional transporter choice | Weight and distance filters, nearby-first results, and a sample request → accept → buyer-confirm flow. Goods and freight payments remain outside the demo. |
| Vehicle subscription idea | A sample ₹100/month activation for an approved active vehicle. No actual subscription is charged. |
| Return loads | A simple sample backhaul board where a transporter can add a route and load description. |
| Two-way ratings | Buyer can review seller and seller can review buyer after a completed order. One sample review per side/order is enforced in the browser. |
| Admin view | Sample user, vehicle, order, fee, and verification counts; approve/reject buttons change sample data only. |
| Responsive website | Layout adapts for desktop and phone-sized screens. |

## Not connected yet

| Live requirement | Needed before launch |
|---|---|
| Phone OTP and user domains | Authentication provider, phone verification, account recovery, and server-side buyer/seller/transporter/admin permissions. The role menu in this folder is only a demo switch. |
| Seller, buyer, and transporter profiles | Database records, profile ownership, validation, and access controls. |
| Verification documents | Secure private file upload, restricted reviewer access, retention/deletion rules, and a clear verification policy. No identity document should be collected in this demo. |
| Real product photos | Upload to private or public object storage as appropriate, file validation, image resizing, and seller ownership checks. |
| Product stock and orders | Database transactions so stock, order status, and different-seller orders stay consistent across devices. |
| ₹10 platform fee | Payment provider integration, server-side payment verification, receipts, refunds, and an agreed tax/accounting treatment. The fee is currently only displayed. |
| Contact exchange | Release phone/business contact only after the backend verifies the fee and the correct order. The demo deliberately shows no real number. |
| Buyer goods payment | Not part of the present model: buyer and seller negotiate and settle the goods payment directly. State this clearly in the real checkout and terms. |
| Transporter ₹100/month fee | Subscription billing, renewals, failed-payment handling, expiry, invoices, and vehicle activation rules. The demo button only changes browser data. |
| Vehicle checks | Private vehicle/driver documents and an approval process. A sample listing is not proof that a real vehicle or transporter is verified. |
| Better transport matching | Verified capacity and availability, vehicle-body/goods compatibility, route distance, dates, and real location/map services. The present matching is only a capacity and distance filter; it is not AI. |
| Transport notifications | Buyer and transporter notifications, booking history, cancellation, dispute, and confirmation states. |
| Return-load matching | Route and time matching against real transport bookings and available loads, with both sides confirming a match. |
| Review integrity | Server-enforced completed-order eligibility, one review per side/order, moderation, abuse reports, and an appeal process. Browser-only rules can be bypassed. |
| Admin dashboard | Protected admin accounts, server-side authorization, audit logs, review queues, and safe account suspension tools. The demo admin page is public sample UI. |
| Advertising income | Ad placements, seller consent, ad review, billing, reporting, and abuse controls. The demo does not sell or display paid ads. |
| Telugu and English | Translation strings, language selector, accessible number/date formatting, and review of Telugu copy. This demo is English-only. |
| Android and iOS apps | A separate app build, device testing, app-store accounts, privacy disclosures, and release work. This folder is a responsive website. |

## Suggested build order

1. Decide the first region, seller types, categories, fee rules, and whether PUSHPAK is a listing platform or an order/transaction facilitator.
2. Create the backend and database for accounts, roles, products, stock, seller orders, fee records, vehicles, bookings, reviews, and admin actions.
3. Add phone OTP and enforce access rules on the server. Admin permissions must never depend on a browser role menu.
4. Add private verification uploads and approval screens. Keep original identity and vehicle documents private.
5. Add the platform fee checkout and verify payment on the server. Unlock seller/buyer contact only after verified payment. Keep goods settlement with the buyer and seller if that remains the chosen model.
6. Add optional transport requests, vehicle subscription billing, vehicle approval, and the three-step booking confirmation.
7. Add return-load matching, order notifications, two-way reviews, admin moderation, and support/dispute flows.
8. Complete business, privacy, food-safety, tax, transport, and terms review for the actual way PUSHPAK will operate before accepting real users.

## Launch decisions to settle

- Does the ₹10 fee apply once per different product line, regardless of how many minimum lots are ordered? This demo uses that rule.
- When is the buyer charged the fee: before seller contact is unlocked, after the seller accepts, or at another point?
- What happens if the seller cannot fulfil an order after the fee is paid?
- Which areas and categories launch first, and which listings require extra checks?
- How are buyer/seller order completion and disputes confirmed when PUSHPAK does not collect the goods payment?
- What exactly is an active vehicle and when does its ₹100/month period start or stop?
- What is the process for returns, damaged goods, cancellations, abusive reviews, and transporter no-shows?


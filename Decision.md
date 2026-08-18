1. Why this approach over the obvious alternative I rejected

My initial idea was a free peer-to-peer ticket transfer tool, where users could transfer an unused ticket to someone they know without any payment involved.

I rejected that approach because, although it solves part of the problem, it does not provide a sustainable business model. More importantly, I wanted Recast to solve a real-life problem rather than simply provide another way to transfer a ticket.

People frequently end up with tickets they can no longer use because of changes in plans, travel, work, emergencies, or other unexpected situations. In many cases, the ticket simply goes unused and the money spent on it is lost. At the same time, someone else may be looking for the same ticket but is unable to purchase it at a reasonable price.

Recast is designed around this gap: one person's unused ticket can become another person's opportunity, while the original buyer can recover part of the money they would otherwise lose.

I therefore changed the concept into a resale marketplace with a transparent 5% platform charge.

The core problem remains the same—helping users recover value from tickets they can no longer use—but the marketplace now also has a clear and sustainable revenue model.

I also wanted the pricing model to be part of the product experience rather than something hidden until checkout. Recast communicates its platform charge upfront and keeps the pricing simple and predictable. This creates a clear contrast with resale platforms where additional convenience or processing fees can significantly increase the final price.

This decision also influenced the homepage itself. The pricing section is not just a pricing table; it explains how Recast makes money while keeping the value proposition understandable to both buyers and sellers.

2. One trade-off I made under the time limit, and what I'd do with a real week

The biggest trade-off was focusing on the complete product experience and frontend quality instead of trying to build an incomplete production backend within the available time.

The current implementation is a frontend simulation designed to demonstrate the complete user experience. The listing, buying, and ticket-transfer interactions show how the product would work, but they are not currently connected to a production database, payment gateway, authentication system, or real theatre booking system.

I made this decision intentionally because, within the time constraint, I wanted to demonstrate a polished and coherent product rather than build several partially completed backend features.

If I had a full week, I would prioritize the following:

Backend and persistence
User authentication
Ticket listings
Booking records
Seller and buyer relationships
Listing and booking status management
Payment integration
Razorpay or Stripe test mode
Automatic calculation of the 5% platform charge
Payment and transaction status handling
Ticket verification
Investigate theatre and ticket-provider APIs
Validate whether a listed ticket is genuine and unused
Explore how the original booking could be invalidated after a successful resale
Production reliability
Server-side validation
Authentication and authorization
Error handling
Database constraints
Refund and transaction handling

The biggest product challenge I would investigate is ticket verification. A resale marketplace ultimately needs to create trust between the buyer, seller, and original ticket provider, so verifying the ticket and preventing duplicate use would be a major priority.

3. Where I used AI tools, and what I personally verified or changed afterward

The idea, product concept, user problem, business model, and overall direction of Recast are my own.

I built the homepage and its interactions myself. I used AI only as a supporting tool during development—for example, to get suggestions when I was stuck, explore alternative approaches, improve small parts of the copy, or quickly check possible implementation solutions.

The actual implementation was reviewed, modified, tested, and understood by me. I did not treat AI-generated code as something to simply copy and submit.

Some of the work I personally handled includes:

Came up with the core Recast concept and the problem it is trying to solve.
Made the decision to move from free ticket transfers to a resale marketplace.
Defined the 5% transparent platform-charge model.
Decided the overall homepage structure and user journey.
Wrote and refined the product messaging and positioning.
Implemented the page structure and UI.
Implemented the interactive listing, buying, and demo-transfer flows.
Worked on the JavaScript behaviour and UI state changes.
Implemented and tested the scroll-reveal interactions.
Reviewed and fixed responsive behaviour for mobile and desktop layouts.
Manually tested the page at approximately 390px and 1440px widths.
Fixed navigation and button sizing issues on smaller screens.
Reviewed the CSS and adjusted spacing, typography, layouts, and component behaviour to match the intended design.
Refactored the initial implementation into index.html, styles.css, and script.js for a cleaner and more maintainable structure.
Tested the final interactions myself and verified that I could explain how the implementation works.

I also made sure that I understood the code I submitted rather than relying on AI to explain it afterward. Any code or suggestion that I used was reviewed and adapted to fit the actual requirements of Recast.

AI was a supporting development tool, not the source of the product idea or the final implementation. The product decisions, coding, debugging, testing, refinement, and final direction were mine.
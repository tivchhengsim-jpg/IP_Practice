# 1 : Why does Booking have an eventId column but Event has no bookingIds column? Where is the “many” side of a 1-N relation stored?
Booking have an eventId column because each booking belong to an event, booking need foreign key "eventid" which is the primary key of Event.
Event has no bookingIds column because we can find each event booking by Booking table which has eventId
The many side is booking.

# 2: booked repeats information we could compute with COUNT and SUM over bookings. Why keep it, and what must the code do so it never becomes wrong?
we keep it to check the nudmber seat quicky without calculating the sum of all booking everytime.
to make it nerver become wrong , the application must update booked whenever a booking is created or canceled, using database transactions to ensure consistency.

# 3: What is the difference between prisma migrate dev and prisma generate? Which one changes the database?
prisma migrate dev:
- create and applies database migration baced on change in the Prisma schema. - - it change database structure such as adding table or column.
prisma generate:
- generate Prisma clident to make Typescript code can interact wth database.
- it doesn't change dsatabase structure

# 4: A page lists 20 events with their bookings. One version runs 1 query, another runs 21. Name the problem and show how include fixes it.
It is N+1 query problem. include can fetch event together with their booking, avoiding seperate quaries for each event.

# 5: Two students book the last seat at the same moment. Explain step by step why the read-check update version can sell two seats and why the conditional updateMany cannot.
The read-check update approach can cause overbooking because two students may read the same available seat before anyone update the database then both creating booking. The conditional updateMany check availability and update book count atomically in PostgreSQL. So the first student succeds and the second receaived HTTP 409 conflict.

# Week 6

## 1. DELETE /events/2 returns 204 and the second call returns 404. Is DELETE still idempotent? Explain with what idempotent means. 

idempotent meaning : sending the request once and sending the request multiple time , has the same effect on the server
Delete is still idemotent. First request delete event so it return 204 no content. the Second request return 404 because event is not exit now. but the server state remain unchanged

## 2. The Vue app on port 5173 calls the API on port 3000. Which program blocks the response when CORS is not configured, and why can curl read it anyway?

web brower blocks the Vue application from reading the API responce when CORS is not configured because Vue on port 5173 but NestJS on port 3000 so they have different origins. 
curl can read it because it donen't enforce the browser's same-origin policy , CORS restrictions.

## 3. EventsController never writes new EventsService(). Who creates the service, when, and how many are created? 

NestjS creates EventService automatically throught its dependency injection container when the application start and constructor get it throught constructor. 
NestJS creates one shared instance of the service by default. it can be reused by the other componentls such as BookingService

## 4. A client sends { "title": "Pitch Night", ..., "booked": 50 }. Which line of code refuses it, and what would happen to booked without it?

the code that refuse it:  forbidNonWhitelisted: true in setup.ts. without it booked is silenly remove by:   whitelist: true . the server will create the event but booked : 0 

## 5. Why is the “not enough seats” rule in BookingsService and not in BookingsController or only in the Vue form?
because controller should only handle HTTP requests , no bussiness logic.  “not enough seats” rule is a bussiness rule that protect data of event's booking and only fronted validation is not secure enough.
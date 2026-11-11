# Week 5 

## 1. You refresh the browser on /events/2 and the page loads. Which program answered that request in development, and what must the production server do so it still works after deployment? 
During development, the Vite development server answers the request when we refresh /events/2 by returning the Vue application's index.html. Vue Router then reads the URL and displays the correct event detail page. After deployment, the production server must support SPA fallback so that requests to frontend routes return index.html instead of a 404 error.

## 2. The guard stops students from opening /events/new. Can a student still create an event? How, and what must stop them? 
yes, they can, by sending post request directly to API. to stop this, the backend must verify user's role and reject the unauthorizes create event request


## 3. EventDetailPage loads its event in a watch on the id with immediate: true, not in onMounted. What bug would onMounted alone cause? 
the bug is : the event detail won't update when user navigates from the ddetail from a product to detail of another project ( /events/1 to /events/2 )


## 4. Why does EventsPage use storeToRefs(store) instead of const { events } = store?
if we use cost { event } = store , we get current array value which not update when store replace it after fecting data. But storeToRefs() create reactive references, so the page can automatically reflect change to events, status and error

## 5. Booking makes two requests: POST the booking, then PATCH the seat count. What happens to the data if the second one fails? How could the server avoid this? 

the request one success , it mean the booking recornd but  if the second fail, mean the number of seats avaible is not descrease. this create inconsistend data and it can cause over booking. Server avoid this by ensuring that both operation succeed together. If one of them fail , both are rolled back
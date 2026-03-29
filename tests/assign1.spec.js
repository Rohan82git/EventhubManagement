import {test , expect } from '@playwright/test'

test.only('Open Event Hub' , async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.locator("#email").fill("demo4482@yopmail.com");
    await page.locator("#password").fill("Vagaro@09");
    await page.locator("#login-btn").click();

    //Verify Logged in
    await page.getByText("Browse Events →").waitFor();
    const Events = await page.getByText("Browse Events →").isVisible();
    expect(Events).toBeTruthy();

    //Step 2 — Create a new event
    // Navigate to /admin/events
    await page.locator(".relative").nth(0).click();
    await page.locator(".z-50.animate-fade-in a").first().waitFor();
    await page.locator(".z-50.animate-fade-in a").first().click();
    const newEvent = await page.getByText("+ New Event").isVisible();
    expect(newEvent).toBeTruthy();
    const Totleseats = 100;

   const eventID =`${Date.now()}`;
   await page.getByLabel("Title").fill(eventID);
   await page.getByPlaceholder("Describe the event…").fill("It is festival");
   await page.getByLabel("Category").selectOption("Festival");
   await page.getByLabel("city").fill("Solapur");
   await page.getByLabel("Venue").fill("237 Mallikarjun nagar");
   await page.getByLabel("Price ($)").fill("0100");
   await page.getByLabel("Total Seats").fill(Totleseats.toString());
  // await page.getByLabel("Image URL (optional)").fill("https//www.nishar.in");
   await page.getByLabel("Event Date & Time").fill("2026-12-15T10:20");
   await page.getByRole("button" , { name : "+ Add Event"}).click();
   await page.locator(".relative.overflow-hidden").waitFor();
   const eventCreated = await page.locator(".relative.overflow-hidden").isVisible();
   expect(eventCreated).toBeTruthy();

   //Find the event card and capture seats
   const EventButton = page.locator("#nav-events");
   await EventButton.click();
   await page.locator("#event-card").nth(0).waitFor();
   const eventcard = await page.locator("#event-card").nth(0).isVisible();
   expect(eventcard).toBeTruthy();

   const eventCount = await page.locator("#event-card").count();
   const EventName = page.locator("div.p-4.flex.flex-col.flex-1");
   let seatNumber = 0;
   console.log(eventID)
   for(let i =0 ; i< eventCount ; ++i){
   const NameEvent = await EventName.locator("a h3").nth(i).textContent();
    if(NameEvent === eventID){
        let seatsText = await EventName.locator(".text-xs.font-semibold.text-emerald-600").nth(i).textContent();
        let seats = seatsText.trim();
        seatNumber = parseInt(seats);
        expect(seatNumber).toEqual(Number(Totleseats.toString()));
        await EventName.locator("#book-now-btn").nth(i).click();
        break;
    }
    //console.log("ID not matched")
   }

   await page.locator("#customerName").fill("John");
   await page.locator("#customer-email").fill("John458@yopmail.com");
   await page.locator("#phone").fill("9763205820");
   await page.locator("#confirm-booking").click();

   await page.locator(".booking-ref.font-mono.font-bold.text-indigo-600").waitFor();
   expect(await page.locator(".booking-ref.font-mono.font-bold.text-indigo-600").isVisible()).toBeTruthy();
   const bookingRef = await page.locator(".booking-ref.font-mono.font-bold.text-indigo-600").textContent();
   console.log(bookingRef);
   await page.getByRole("button",{ name : "View My Bookings"}).click();

   //Verify booking
   expect(page.url()).toContain("/bookings");
   const BookCard = page.locator(".flex-1.min-w-0");
   await BookCard.first().waitFor();
   const numBookCard = await BookCard.count();

   for(let i = 0; i< numBookCard ; ++i){
   const verifyrefid = await BookCard.locator(".booking-ref").nth(i).textContent();
   if(verifyrefid == bookingRef){
    expect(await BookCard.nth(i).locator(" h3").textContent()).toEqual(eventID);
    await EventButton.click();
    for(let j =0 ; j< eventCount ; ++j){
    const NameEvent = await EventName.locator("a h3").nth(j).textContent();
    if(NameEvent === eventID){
        let seatsText = await EventName.locator(".text-xs.font-semibold.text-emerald-600").nth(j).textContent();
        let seats = seatsText.trim();
        seatNumber = parseInt(seats);
        console.log(seatNumber);
        expect(seatNumber).toEqual(Number(Totleseats.toString())-1);
        break;
    }
    //console.log("ID not matched")
    }
    break;
    }
   }
})
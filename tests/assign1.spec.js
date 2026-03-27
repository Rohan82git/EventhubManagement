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

   await page.getByLabel("Title").fill("Diwali");
   await page.getByPlaceholder("Describe the event…").fill("It is festival");
   await page.getByLabel("Category").selectOption("Festival");
   await page.getByLabel("city").fill("Solapur");
   await page.getByLabel("Venue").fill("237 Mallikarjun nagar");
   await page.getByLabel("Price ($)").fill("0100");
   await page.getByLabel("Total Seats").fill("0100");
  // await page.getByLabel("Image URL (optional)").fill("https//www.nishar.in");
   await page.getByLabel("Event Date & Time").fill("2026-12-15T10:20");
   await page.getByRole("button" , { name : "+ Add Event"}).click();
   await page.locator(".relative.overflow-hidden").waitFor();
   const eventCreated = await page.locator(".relative.overflow-hidden").isVisible();
   expect(eventCreated).toBeTruthy();
   await page.pause();



})
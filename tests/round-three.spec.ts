import {test,expect} from "@playwright/test";

for(const width of [390,768,1440]){
 test(`round three content and routes at ${width}px`,async({page})=>{
  test.setTimeout(60000);
  await page.setViewportSize({width,height:1000});
  await page.goto("/");
  await expect(page.locator(".hero-facts")).toContainText("I-20 Issuing School");
  await expect(page.locator(".hero-facts")).not.toContainText("Since 1998");
  await expect(page.locator('main > section').first().locator("img")).toHaveAttribute("src","/images/home/hero-desktop.webp");
  await page.goto("/programs/english/general/");
  await expect(page.getByRole("heading",{name:"English Proficiency Levels",exact:true})).toBeVisible();
  await expect(page.getByText("Intermediate Plus",{exact:true}).filter({ visible: true }).first()).toBeVisible();
  await page.goto("/programs/english/semi-intensive/");
  await expect(page.locator("main")).toContainText("4 Days per Week");
  await expect(page.locator("main")).not.toContainText("Monday to Friday");
  await expect(page.locator("main")).toContainText("10 Week per Session");
  await page.goto("/programs/university-pathway/higher-education/");
  await expect(page.getByRole("heading",{name:"From English to Global Education"})).toBeVisible();
  await expect(page.getByRole("heading",{name:"1. Choose a University"})).toBeAttached();
  await page.goto("/youth-camp/");
  await expect(page.getByRole("heading",{name:"What’s included",exact:true})).toBeAttached();
  await expect(page.locator("#main > section:first-child + #camp-programs")).toHaveCount(1);
  await page.goto("/youth-camp/enrollment-process/");
  await expect(page.locator("main ol li")).toHaveCount(5);
  await expect(page.locator("main ol li").last()).toContainText("05");
  await expect(page.getByRole("heading",{name:"What’s included",exact:true})).toHaveCount(0);
  await page.goto("/study-online/");
  await expect(page.locator('[data-orbit]')).toHaveCount(0);
  await expect(page.locator('section[aria-labelledby="benefits-title"] li')).toHaveCount(5);
  await page.goto("/study-online/pathway/");
  await expect(page.locator("main")).toContainText("100+ top universities across the United States, Canada, and Europe.");
  await page.goto("/study-online/private-lessons/");
  await expect(page.locator("main")).not.toContainText("R$");
  await expect(page.locator("main")).toContainText("Contact our team for current pricing");
  await expect(page.locator("#contact-form")).toHaveCount(0);
  await expect(page.locator("section[aria-labelledby=lesson-pricing] a")).toHaveAttribute("href", "/contact/");
  await page.goto("/study-online/exam-preparation/");
  await expect(page.locator("main")).not.toContainText("Boca Raton");
  await expect(page.locator("main").getByRole("table")).toHaveCount(0);
 });
}

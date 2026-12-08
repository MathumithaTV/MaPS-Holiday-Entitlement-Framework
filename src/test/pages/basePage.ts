import { Locator, Page, expect} from "@playwright/test";

export class BasePage
{
// ----------------------------------
// Constructor
// ----------------------------------   
 constructor(protected page : Page) {

 }

 async waitForElementToBeVisible(locator: Locator, timeout: 1000000) {
    await locator.waitFor({ state: 'visible', timeout });
}

async scrollToBottom() {
    await this.page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
  }

  async waitAndClick(locator: string) {
    const element = this.page.locator(locator);
    await element.waitFor({
      state: "visible"
    });
    await element.click();
  }

  async click(locator : Locator) : Promise <void> {
    await locator.click();
  }

  async navigateTo(link: string) {
    await this.page.click(link)
    await Promise.all([
      this.page.waitForURL(link)
    ])
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded', { timeout: 120000 });
  }

  async fill (locator: Locator, value : string): Promise<void>{
    await locator.fill(value);
 }

 async getText(locator: Locator): Promise<string>{
    return (await locator.textContent()) ?? "";
}

async check(locator : Locator) : Promise<void>{
  await locator.check();
}

async uncheck (locator : Locator) : Promise<void>{
    await locator.uncheck();
}

async isVisible(locator : Locator) : Promise<boolean>{
    return await locator.isVisible();
}

async verifyText (locator : Locator, expectedText: string) : Promise<void>{
    await expect(locator).toHaveText(expectedText);
}

async verifyTitle(locator: Locator, expectedTitle: string) : Promise<void>{
    await expect(this.page).toHaveTitle(expectedTitle);
}

}
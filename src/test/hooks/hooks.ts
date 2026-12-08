import {Before, After, setDefaultTimeout} from "@cucumber/cucumber";
import {Browser, BrowserContext, chromium, Page} from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { IrregularHolidayEntitlementPage } from "../pages/irregularHolidayEntitlementPage";
import { RegularHolidayEntitlementPage } from "../pages/regularHolidayEntitlementPage";

setDefaultTimeout(60000);


Before(async function (){

    this.browser = await chromium.launch({
        headless: false
    });

    this.context = await this.browser.newContext();

    this.page = await this.context.newPage();
    this.loginPage = new LoginPage(this.page);
    this.irregularHolidayEntitlementPage = new IrregularHolidayEntitlementPage(this.page);
    this.regularHolidayEntitlementPage = new RegularHolidayEntitlementPage(this.page);
    this.holidayEntitlementPage = this.irregularHolidayEntitlementPage;

});

After(async function (){

    await this.page.close();

    await this.context.close();

    await this.browser.close();

});
import { setWorldConstructor, World, IWorldOptions} from "@cucumber/cucumber";
import { Browser, BrowserContext, Page} from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { IrregularHolidayEntitlementPage } from "../pages/irregularHolidayEntitlementPage";
import { regularHolidayEntitlementPage } from "../pages/regularHolidayEntitlementPage";

export class CustomWorld extends World{

    browser!: Browser;
    context!: BrowserContext;
    page!: Page;
    loginPage!: LoginPage;
    irregularHolidayEntitlementPage!: IrregularHolidayEntitlementPage;
    regularHolidayEntitlementPage!: regularHolidayEntitlementPage;

    constructor(options: IWorldOptions){
        super(options);
    }
}

setWorldConstructor(CustomWorld);
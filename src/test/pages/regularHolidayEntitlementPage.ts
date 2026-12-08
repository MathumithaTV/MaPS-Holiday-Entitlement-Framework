import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './basePage';
import { LoginPage } from './loginPage';
import { IrregularHolidayEntitlementPage } from './irregularHolidayEntitlementPage';
import { holidayEntitlementData } from '../data/holidayEntitlementData';

export class RegularHolidayEntitlementPage extends BasePage {

    private noButton: Locator;
    private continueButton: Locator;
    private holidayEntitlementList: Locator;
    private entitlementResult: Locator;
    private daysWorkedPerWeekButton: Locator;
    private monthTextBox: Locator;
    private dayTextBox: Locator;
    private yearTextBox: Locator;
    private errorText: Locator;
    private hoursWorked: Locator;


    constructor(page: Page) {
        super(page);

        this.noButton = page.locator('[id="response-1"]');
        this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
        this.holidayEntitlementList = page.locator('.govuk-radios');
        this.entitlementResult = page.locator('main');
        this.daysWorkedPerWeekButton = page.locator('[value="days-worked-per-week"]');
        this.monthTextBox = page.getByLabel('[name="response[month]"]');
        this.dayTextBox = page.getByLabel ('[name="response[day]"]');
        this.yearTextBox = page.getByLabel('[name="[response[year]"]');
        this.errorText = page.locator('.govuk-error-message')
        this.hoursWorked = page.locator('[id="response"]')
       
    }

    async clickNoButton(buttonName?: string) {
        await this.noButton.check();
    }

    async holidayList(holidayList: string) {
        await expect(this.holidayEntitlementList).toContainText(holidayList);
    }

    async selectCalculationMethod(calculationBasis: string) {
       await this.daysWorkedPerWeekButton.check();
    }

    // async clickContinueButton(buttonName?: string){
    //     await this.continueButton.click();
    // }

    async selectPeriod(period: string) {
        const periodLabel =
            period === 'full-year' ? /full leave year/i : new RegExp(period, 'i');
        await this.page.getByRole('radio', { name: periodLabel }).check();
    }

    async enterDaysWorked(daysWorked: string) {
        await this.hoursWorked.fill(daysWorked);
    }

    async calculateHolidayEntitlement() {
        await this.continueButton.click();
    }

    async verifyHolidayEntitlement(expectedResult: string){
        await expect(this.entitlementResult).toContainText(expectedResult);
    }

async enterEmploymentStartDate(day: string, month: string, year: string)
 {await this.dayTextBox.fill(day); 
  await this.monthTextBox.fill(month);
  await this.yearTextBox.fill(year);
}

async verifyErrorMessage(errorMessage: string) {
  await expect(this.errorText).toContainText(errorMessage);
}


}   
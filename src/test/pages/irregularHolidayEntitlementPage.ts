import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './basePage';
import { LoginPage } from './loginPage';

export class IrregularHolidayEntitlementPage extends BasePage {

    private yesButton: Locator;
    private continueButton: Locator
    private dayTextBox: Locator;
    private monthTextBox: Locator;
    private yearTextBox: Locator;
    private hoursWorkedTextBox: Locator;
    private entitlementResult: Locator;

    constructor(page: Page) {
        super(page);

        this.yesButton = page.locator('[id="response-0"]');
        this.continueButton = page.getByRole('button', {name: 'continue'});
        this.dayTextBox = page.locator('[name="response[day]"]');
        this.monthTextBox = page.locator('[name="response[month]"]');
        this.yearTextBox = page.locator('[name="response[year]"]');
        this.hoursWorkedTextBox = page.locator('[name="response"]');
        this.entitlementResult = page.locator('p').filter({
            hasText: 'The statutory entitlement for this pay period is'
        });
        
    }

    async clickYesButton(): Promise<void> {
        await this.yesButton.check();
    }

    async clickContinueButton(buttonName: string): Promise<void> {
        await this.continueButton.click();
    }

    async enterLeaveYearStartDate(day: string, month: string, year: string){
    
    await this.dayTextBox.fill(day);
    await this.monthTextBox.fill(month);
    await this.yearTextBox.fill(year);
}

async enterHoursWorked(hoursWorked: string){
    await this.hoursWorkedTextBox.fill(hoursWorked);
}
async verifyCalculationBasis(expectedText: string){
    await expect(this.entitlementResult).toContainText(expectedText);

}
async verifyEntitlementPayPeriod(calculationBasis: string) {
    await expect(this.entitlementResult).toContainText(calculationBasis);
    console.log('Entitlement pay period is verified as:', calculationBasis);

}

}
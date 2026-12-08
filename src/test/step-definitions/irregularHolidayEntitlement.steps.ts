import{ Given, When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test';
import { ConfigManager} from '../config/ConfigManager';
import { LoginPage } from '../pages/loginPage';
import { IrregularHolidayEntitlementPage } from '../pages/irregularHolidayEntitlementPage';

When('User clicks {string} button and continues to the next page', async function(buttonName : string){

  await this.irregularHolidayEntitlementPage.clickYesButton(buttonName);
})

Then('User click on {string} button', async function(buttonName : string){

    await this.irregularHolidayEntitlementPage.clickContinueButton(buttonName);
} )

// Then('User click on {string} button again', async function(buttonName : string){

//     await this.irregularHolidayEntitlementPage.clickContinueButton(buttonName);
// } )

Then('User enters date {string} {string} {string}', async function (day: string, month: string, year: string){
    
  await this.irregularHolidayEntitlementPage.enterLeaveYearStartDate(day, month, year);
});

When('User enters hours worked as {string}', async function(hoursWorked : string){

  await this.irregularHolidayEntitlementPage.enterHoursWorked(hoursWorked);
});
    

Then('User should see entitlement pay period as {string}', async function(calculationBasis : string){

    await this.irregularHolidayEntitlementPage.verifyCalculationBasis(calculationBasis);

} )

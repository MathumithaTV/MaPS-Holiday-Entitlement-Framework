import {Given, When, Then} from '@cucumber/cucumber'
import { expect } from '@playwright/test';
import { ConfigManager} from '../config/ConfigManager';

Given('User is on the Holiday Entitlement Calculator page', async function () {

    await this.page.goto(ConfigManager.baseURL, {waitUntil: 'load', timeout: 60000});

})

Then('User should see the URL', async function(){
   
    await expect(this.page).toHaveURL(ConfigManager.baseURL);
})

When ('User clicks on the "Start" button to begin the holiday entitlement calculation', async function(){
    
    await this.loginPage.clickStart();
})

Then('User should see the page heading as {string}', async function(expectedText : string){
    
    await this.loginPage.verifyHeading(expectedText);
})

Then('User verify the radio button {string}, {string} options available', async function(yesOption : string, noOption : string){

    await this.loginPage.verifyRadioButtonOption(yesOption, noOption);
})
 

// When ('I select {string} for irregular hours', async function(irregularHours: string){

//     await this.holidayEntitlementPage.selectIrregularHours(irregularHours);
// })

// Then (' I select {string} as the calculation basis', async function(calculationBasis: string){

//     await this.holidayEntitlementPage.selectCalculationBasics(ca, timeout: 6000})lculationBasis);
    
// })

// When ('I select {string} as the leave period', async function(period: string){

//     await this.holidayEntitlementPage.selectPeriod(period);
    
// })

// Then ('I enter {int} days worked per week', async function(inputValue : number ){

//  await this.holidayEntitlementPage.selectInputValue(inputValue.toString());

// })

// Then ('I navigate to calculate my holiday entitlement', async function(){
//   await this.holidayEntitlementPage.holidayEntitlement();

// })


// Then ('I should see {string} as the holiday entitlement', async function(expectedResult : string){

//     await this.holidayEntitlementPage.resultHolidayEntitelement();
//     })

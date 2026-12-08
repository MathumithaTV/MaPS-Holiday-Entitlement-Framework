import{ Given, When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test';
import { ConfigManager} from '../config/ConfigManager';
import { LoginPage } from '../pages/loginPage';
import { IrregularHolidayEntitlementPage } from '../pages/irregularHolidayEntitlementPage';
import { RegularHolidayEntitlementPage } from '../pages/regularHolidayEntitlementPage';
import { holidayEntitlementData } from '../data/holidayEntitlementData';

function getRegularEmployeeData(employee: string) {
  switch (employee) {
    case 'fullTimeEmployee':
      return holidayEntitlementData.fullTimeEmployee;
    case 'partTimeEmployee':
      return holidayEntitlementData.partTimeEmployee;
    default:
      throw new Error(`Unknown regular-hours employee scenario: ${employee}`);
  }
}

When('User clicks irregularHours option {string}', async function(buttonName : string){

  await this.regularHolidayEntitlementPage.clickNoButton(buttonName);
})

Then('User checks the {string} options avalaible', async function(holidayList : string){
    await this.regularHolidayEntitlementPage.holidayList(holidayList);
} )

Then('User selects {string} as calculation basis', async function (calculationMethod: string){
    
  await this.regularHolidayEntitlementPage.selectCalculationMethod(calculationMethod);
});


When('User selects {string} as leave period', async function(period: string){
  
    await this.regularHolidayEntitlementPage.selectPeriod(period);
});

When(
  'User enters days worked per week for {string}',async function (employeeType: string) {
    const employeeData = getRegularEmployeeData(employeeType) as {inputValue: string;};
    await this.regularHolidayEntitlementPage.enterDaysWorked(employeeData.inputValue);

  }
);

Then('User should see holiday entitlement for {string}',async function (expectedResult: string) {
 
    await this.regularHolidayEntitlementPage.verifyHolidayEntitlement(expectedResult);
});

Then('User enters employment start date for {string}',async function (employeeType: string) {

  const employeeData = getRegularEmployeeData(employeeType) as typeof holidayEntitlementData.fullTimeEmployee & {employmentStartDay: string;employmentStartMonth: string;employmentStartYear: string;};

  await this.regularHolidayEntitlementPage.enterEmploymentStartDate(employeeData.employmentStartDay,employeeData.employmentStartMonth,employeeData.employmentStartYear);
});

  Then('User enters leave year start date for {string}', async function (day: string, month: string, year: string){
    
  await this.irregularHolidayEntitlementPage.enterLeaveYearStartDate(day, month, year);
});

Then('User should see entitlement pay period for {string}', async function(calculationBasis : string){

    await this.irregularHolidayEntitlementPage.verifyCalculationBasis(calculationBasis);

} );

Then('User should see the error message {string}', async function(errorMessage : string){

    await this.regularHolidayEntitlementPage.verifyErrorMessage(errorMessage);

});


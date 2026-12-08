@Regression

Feature: Verify regular hours holiday entitlement


Background:
    Given User is on the Holiday Entitlement Calculator page
    And User should see the URL
    When User clicks on the "Start" button to begin the holiday entitlement calculation

Scenario Outline: Verify user can select see the entitlement options
    
    When User should see the page heading as "Does the employee work irregular hours or for part of the year?"
    Then User clicks irregularHours option "no"
    And User click on "Continue" button
    Then User should see the page heading as "Is the holiday entitlement based on:"
    When User checks the "<calculationMethod>" options avalaible
    And User click on "Continue" button
    
Examples:
| calculationMethod    |
| days worked per week |
| hours worked per week|
| annualised hours     |
| compressed hours     |
| shifts               |
    
Scenario: Verify holiday entitlement calculation for regular hours employees with days worked per week 
    
    #Given User is on the Holiday Entitlement Calculator page
    #And User click on "Continue" button
    When User should see the page heading as "Does the employee work irregular hours or for part of the year?"
    When User clicks irregularHours option "No"
    And User click on "Continue" button
    And User selects "days worked per week" as calculation basis
    And User click on "Continue" button
    And User selects "full-year" as leave period
    And User enters days worked per week for "<employeeType>"
    Then User should see holiday entitlement for "<employeeType>"

Examples:
| employeeType     |
| fullTimeEmployee |


 
Scenario: Verify holiday entitlement for a part-time employee working 3 days

    #Given User is on the Holiday Entitlement Calculator page
    #And User click on "Continue" button
    When User should see the page heading as "Does the employee work irregular hours or for part of the year?"
    When User clicks irregularHours option "no" 
    And User click on "Continue" button
    And User selects "days worked per week" as calculation basis
    And User click on "Continue" button
    And User selects "full-year" as leave period
    And User enters days worked per week for "<employeeType>"
    Then User should see holiday entitlement for "<employeeType>"

Examples:
| employeeType     |
| partTimeEmployee |

Scenario Outline: Verify annualised-hours leave period for an employee starting part way through the leave year

    When User clicks irregularHours option "no"
    And User click on "Continue" button
    And User selects "annualised hours" as calculation basis
    And User click on "Continue" button
    Then User enters employment start date for "<employeeType>"
    And User click on "Continue" button
    And User enters leave year start date for "<employeeType>"
    And User click on "Continue" button
    Then User should see entitlement pay period for "<employeeType>"
    

Examples:
| employeeType       |
| annualisedEmployee |

Scenario Outline: Verify validation message Verify validation message when leave year start date is later than employment start date

    When User clicks irregularHours option "no"
    And User click on "Continue" button
    And User selects "annualised hours" as calculation basis
    And User click on "Continue" button
    Then User enters employment start date for "<messageValidation>"
    And User click on "Continue" button
    And User enters leave year start date for "<messageValidation>"
    And User click on "Continue" button
    Then User should see the error message "Your leave year start date must be earlier than your employment start date of 01 January 2026."

Examples:
| employeeType       |
| messageValidation  |




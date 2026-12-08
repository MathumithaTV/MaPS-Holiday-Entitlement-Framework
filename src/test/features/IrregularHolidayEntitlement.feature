@Regression

Feature: Verify irregular hours holiday entitlement


Background:
    Given User is on the Holiday Entitlement Calculator page
    And User should see the URL
    When User clicks on the "Start" button to begin the holiday entitlement calculation
    
Scenario Outline: Verify holiday entitlement calculation for irregular hours employees 
    
    Given User should see the page heading as "Does the employee work irregular hours or for part of the year?"
    When User clicks "yes" button and continues to the next page
    And User click on "Continue" button
    Then User enters date "<day>" "<month>" "<year>"
    And User click on "Continue" button
    When User enters hours worked as "<hoursWorked>"
    And User click on "Continue" button
    Then User should see entitlement pay period as "<calculationBasis>"
    
 Examples:
 | day | month   | year | hoursWorked | calculationBasis      |
 | 1    | 1      | 2026 | 20          |      2 hours          |
 | 1    | 1      | 2026 | 37.5        |      5 hours          |
 | 1    | 1      | 2026 | 150         |      18 hours         |
 
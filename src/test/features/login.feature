@Regression
@Login

Feature: Verify Holiday Entightlement URL and page title

Background:
    Given User is on the Holiday Entitlement Calculator page
    And User should see the URL
    When User clicks on the "Start" button to begin the holiday entitlement calculation
    
Scenario: Verify the page heading and radio button options

   Then User should see the page heading as "Does the employee work irregular hours or for part of the year?"
   And User verify the radio button "yes", "no" options available
  
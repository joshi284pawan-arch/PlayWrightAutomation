Feature: Form Authentication - Heroku Internet Application
  As a user
  I want to authenticate using form authentication
  So that I can access the secure area of the application

  Background:
    Given User navigates to the Heroku Internet application
    And User waits for the page to load completely

  @Smoke @Web @Authentication
  Scenario: Complete login and logout flow
    When User clicks on Form Authentication link
    Then User should see the login form
    When User enters username "tomsmith"
    And User enters password "SuperSecretPassword!"
    And User clicks the Login button
    Then User should see the success message "You logged into a secure area!"
    When User clicks the Logout button
    Then User should see the login message "You logged out of the secure area!"

Feature: Login Functionality
  As a user
  I want to be able to log in to the application
  So that I can access my account

  @valid_login
  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I enter valid username "Admin"
    And I enter valid password "admin123"
    And I click the login button
    Then I should be logged in successfully
    And I log out from the application
    Then I should be redirected back to the login page

   
  @Invalid_login
  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I enter valid username "Admin01"
    And I enter valid password "Admin123"
    And I click the login button
    Then I should be logged in successfully

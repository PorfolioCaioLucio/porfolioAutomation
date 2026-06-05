Feature: User Login
  User Story: LOG-001 - User Login
  As a returning customer
  I want to log into my account securely
  So that I can access my saved information and purchase history

  @authentication @login @positive @login
  Scenario: Successful login with username
    Given I navigate to "sdetunicorns" page on 
    And I am on the login tab
    When I enter "CaioLucio" in username field
    And I enter "fzk7Ndu2YFTAwY4" in password field
    And I click "Log in" button
    Then I should be redirected to account dashboard
    And I should see welcome message
    And I should be logged in successfully

  @authentication @login @positive @login
  Scenario: Successful login with email
    Given I navigate to "My Account" page
    And I am on the login tab
    When I enter "caio.kronbauer@globant.com" in username field
    And I enter "fzk7Ndu2YFTAwY4" in password field
    And I click "Log in" button
    Then I should be redirected to account dashboard
    And I should see welcome message
    And I should be logged in successfully

  @authentication @login @negative @login
  Scenario: Login with invalid username
    Given I navigate to "My Account" page
    And I am on the login tab
    When I enter "fakeuser1" in username field
    And I enter "fakepass1" in password field
    And I click "Log in" button
    Then I should see "Invalid username or password" error message
    And I should remain on login page

  @authentication @login @negative @login
  Scenario: Login with invalid password
    Given I navigate to "My Account" page
    And I am on the login tab
    When I enter "fakeuser2" in username field
    And I enter "fakepass2" in password field
    And I click "Log in" button
    Then I should see "Invalid username or password" error message
    And I should remain on login page
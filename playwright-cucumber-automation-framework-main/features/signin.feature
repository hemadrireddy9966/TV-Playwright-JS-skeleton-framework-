Feature: Sign-In to Translate.Video with OTP
  As a user of Translate.Video
  I want to log in with my email and OTP verification
  So that I can access the dashboard and translate videos

  @signin @smoke
  Scenario: User successfully logs in with email and OTP
    Given I navigate to Translate.Video sign-in page
    When I enter my email address
    And I receive an OTP on my email
    And I enter the OTP code
    Then I should be logged in and see the dashboard and then signout from the application

Feature: login Verification with credentials
Scenario: valid Credential Login
Given User is on the login page
When User logs in with valid credentials "standard_user" and "secret_sauce"
Then Verify Dashboard page is loaded
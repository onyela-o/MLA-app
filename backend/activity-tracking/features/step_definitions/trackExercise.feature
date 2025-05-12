Feature: Tracking an exercise

  Scenario: Submitting a default exercise option
    Given I am a registered user
    When I submit an exercise with type "Running"
    Then it should be saved successfully

  Scenario: Submitting a custom exercise
    Given I am a registered user
    When I submit an exercise with custom type "Dancing"
    Then it should be saved successfully

  Scenario: Submitting an exercise without entering a duration
    Given I am a registered user
    When I submit an exercise without a duration
    Then I should receive a validation error
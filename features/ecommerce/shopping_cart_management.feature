Feature: Shopping Cart Management
  User Story: ECOMMERCE-002 - Shopping Cart Management
  As a customer
  I want to add products to my cart and manage the contents
  So that I can purchase multiple items in a single transaction

  @ecommerce @cart @positive @cart @only
  Scenario: Add single product to cart
    Given I am on the Shop page
    And I see a product I want to purchase
    When I click Add to cart on that product
    Then the cart icon in header should update with item count
    And I should see a confirmation message

  @ecommerce @cart @positive @only @cart @sale
  Scenario: View cart contents
    Given I have added products to my cart
    When I navigate to the cart page
    Then I should see all added items with details
    And I should see 2 product images
    And I should see 2 product names and prices
    And I should see 2 quantity selectors
    And I should see 2 remove item buttons
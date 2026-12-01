Feature: Ecommerce Order placement

    @Regression
    Scenario: placing the order

        Given a login to Ecommerce application with "usernajay191026patil4321@gmail.com" and "Ajay@#1245"
        When Add "zara coat 4" to cart
        Then Verify "zara coat 4" is displayed in the cart
        When Enter valid details and place the order
        Then Verify order in present in the order history


Feature: Ecommerce Validations

    @Validation
    Scenario Outline: placing the order

        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username                           | password   |
            | usernajay191026patil4321@gmail.com | Ajay@#1245 |

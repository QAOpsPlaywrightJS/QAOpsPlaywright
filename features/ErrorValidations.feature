Feature: Ecommerce Validations

    @Validation
    @foo
    Scenario Outline: placing the order
        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username                           | password   |
            | usernajay191026patil4321@gmail.com | Ajay@#1245 |
            | hello@123.com                      | Iamn@123   |


#  Parametrization, parellel, html, rerun failed test cases


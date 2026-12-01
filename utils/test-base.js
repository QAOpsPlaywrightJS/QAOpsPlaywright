const base = require('@playwright/test');


exports.customtest = base.test.extend(
    {
        testDataForOrder:
        {
            username: "ajay191026patil4321@gmail.com",
            password: "Ajay@#1245",
            productname: "ZARA COAT 3"
        }
    })
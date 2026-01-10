## Restaurant management simple app

## tech stack 

Express, Postgres, Sequelize

## Role based authentication
- Separate middlewares for manager, cashier and kitchen_worker so can they access their resources
- All protected endpoints require a JWT token in the `Authorization` header as `Bearer <token>`.
- Roles: `manager`, `cashier`, `kitchen_worker`.

## API Domain
https://foodspot-s5pa.onrender.com
- deployed in render
## Modules

## User Module (/users)

- view all users of restaurant workers like cashier, kitchen worker and manager
- Manager have access to create account for the workers
- login system for managers , cashier and kitchen_worker separately

## Menu module (/menu)
- Manager have access to create the food menu items , and update the stock of the item
- view menu items for cashier so he can select items to make order
- Manager have access to remove the stock item make it as isAvailable false

## Kitchen module (/kitchen)

- shows created orders to the kitchen worker so kitchen worker can process the orders

## Order module (/orders)

- cashier have access to take orders from customers
- Kitchen worker have access to update the status of the order
- manager have access to see the history of orders filtering by date

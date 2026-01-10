## Restaurant management simple app

## tech stack 

Express, Postgres, Sequelize

## Role based authentication
- Separate middlewares for manager, cashier and kitchen_worker so can they access their resources
- All protected endpoints require a JWT token in the `Authorization` header as `Bearer <token>`.
- Roles: `manager`, `cashier`, `kitchen_worker`.

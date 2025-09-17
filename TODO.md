# TODO: Adding Employee Data and Testing Full CRUD API Endpoints

## 1. Update Employee Seeder
- Update the sample employees seeder to create User and EmployeeProfile records instead of the old Employee model.
- Add more realistic sample data for testing.

## 2. Run Database Migrations and Seeders
- Ensure database is set up and run migrations.
- Run the seeders to populate sample employee data.

## 3. Start Backend Server
- Start the backend server in development mode.

## 4. Test Employee CRUD API Endpoints
- Test GET /employees (list employees).
- Test POST /employees (create new employee).
- Test PUT /employees/:id (update employee).
- Test DELETE /employees/:id (delete employee).
- Test error cases: invalid data, unauthorized access, non-existent IDs.

## 5. Test Frontend EmployeesPage.jsx
- Start the frontend development server.
- Navigate to EmployeesPage and verify it displays employee data from API.
- Test loading states and error handling.

## 6. Test Other HR Dashboard Pages and Flows
- Test ApprovalsPage.jsx for employee approvals.
- Test PayrollPage.jsx for payroll management.
- Verify navigation and data flows between HR pages.

## 7. Test Error Handling and Edge Cases
- Test API with invalid tokens, wrong roles.
- Test frontend with network errors, empty data.
- Test edge cases like long names, special characters in data.

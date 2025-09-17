#!/bin/bash

# Test Employee CRUD API endpoints using curl

BASE_URL="http://localhost:5000/api/employees"
AUTH_TOKEN=""

# Function to login and get auth token
login() {
  echo "Logging in as HR user..."
  AUTH_TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d '{"email":"admin@paynest.com","password":"Admin@123"}' | jq -r '.token')
  if [ "$AUTH_TOKEN" == "null" ] || [ -z "$AUTH_TOKEN" ]; then
    echo "Failed to login"
    exit 1
  fi
  echo "Logged in successfully"
}

# Test GET employees
test_get_employees() {
  echo "Testing GET /employees"
  curl -s -H "Authorization: Bearer $AUTH_TOKEN" $BASE_URL | jq .
}

# Test POST create employee
test_create_employee() {
  echo "Testing POST /employees"
  curl -s -X POST $BASE_URL -H "Authorization: Bearer $AUTH_TOKEN" -H "Content-Type: application/json" -d '{
    "fullName": "Test User",
    "email": "testuser@example.com",
    "password": "TestPass123",
    "jobTitle": "Tester",
    "phone": "1234567890",
    "address": "123 Test St",
    "startDate": "2023-06-01"
  }' | jq .
}

# Test PUT update employee
test_update_employee() {
  echo "Testing PUT /employees/:id"
  EMPLOYEE_ID=$(curl -s -H "Authorization: Bearer $AUTH_TOKEN" $BASE_URL | jq -r '.[0].id')
  if [ -z "$EMPLOYEE_ID" ]; then
    echo "No employees found to update"
    return
  fi
  curl -s -X PUT $BASE_URL/$EMPLOYEE_ID -H "Authorization: Bearer $AUTH_TOKEN" -H "Content-Type: application/json" -d '{
    "phone": "0987654321"
  }' | jq .
}

# Test DELETE employee
test_delete_employee() {
  echo "Testing DELETE /employees/:id"
  EMPLOYEE_ID=$(curl -s -H "Authorization: Bearer $AUTH_TOKEN" $BASE_URL | jq -r '.[] | select(.email=="testuser@example.com") | .id')
  if [ -z "$EMPLOYEE_ID" ]; then
    echo "No test employee found to delete"
    return
  fi
  curl -s -X DELETE $BASE_URL/$EMPLOYEE_ID -H "Authorization: Bearer $AUTH_TOKEN" | jq .
}

# Run tests
login
test_get_employees
test_create_employee
test_update_employee
test_delete_employee

echo "Employee CRUD API tests completed."

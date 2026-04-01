import { useState } from 'react';
import { ApiResponse, Employee } from '../types/employee';

export const useEmployees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchEmployees = async () => {
    try {
      const response = await fetch(
        'https://dummy.restapiexample.com/api/v1/employees'
      );
      const json: ApiResponse = await response.json();

      const filtered = json.data.filter(
        (emp) => emp.employee_salary > 500000
      );

      setEmployees(filtered);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const reloadData = () => {
    setLoading(true);
    setError(false);
    fetchEmployees();
  };

  return {
    employees,
    loading,
    error,
    fetchEmployees,
    reloadData,
  };
};

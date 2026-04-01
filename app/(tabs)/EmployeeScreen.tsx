import React, { useEffect } from 'react';
import {
    ActivityIndicator,
    Button,
    FlatList,
    Text,
    View,
} from 'react-native';
import { useEmployees } from '../../hooks/useEmployees';
import { employeeStyles } from '../../styles/employeeStyles';

const getBackgroundColor = (age: number) => {
  if (age >= 50) return 'green';
  if (age >= 40) return 'yellow';
  if (age >= 30) return 'blue';
  if (age >= 20) return 'red';
  return '#e5e7eb';
};

export default function EmployeeScreen() {
  const { employees, loading, error, fetchEmployees, reloadData } = useEmployees();

  useEffect(() => {
    fetchEmployees();
  }, []);

  if (loading) {
    return (
      <View style={employeeStyles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading employees...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={employeeStyles.center}>
        <Text>Failed to load data</Text>
        <Button title="Reload" onPress={reloadData} />
      </View>
    );
  }

  if (employees.length === 0) {
    return (
      <View style={employeeStyles.center}>
        <Text>No employees found</Text>
        <Button title="Reload" onPress={reloadData} />
      </View>
    );
  }

  return (
    <View style={employeeStyles.container}>
      <Button title="Reload Data" onPress={reloadData} />

      <FlatList
        data={employees}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={[
              employeeStyles.card,
              { backgroundColor: getBackgroundColor(item.employee_age) },
            ]}
          >
            <Text>Name: {item.employee_name}</Text>
            <Text>Age: {item.employee_age}</Text>
            <Text>Salary: {item.employee_salary}</Text>
          </View>
        )}
      />
    </View>
  );
}
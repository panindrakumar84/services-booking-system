import { getCustomers } from "@/lib/api";
import { createContext, useContext, useEffect, useState } from "react";

export const CustomerContext = createContext();

export const CustomerProvider = ({ children }) => {
  const [currentCustomer, setCurrentCustomer] = useState(null);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const loadCustomers = async () => {
      try {
        const result = await getCustomers();
        const customersData = result.data;
        setCustomers(customersData);
        if (customersData.length > 0) {
          setCurrentCustomer(customersData[0]);
        }
      } catch (error) {
        console.error(error);
      }
    };
    loadCustomers();
  }, []);

  return (
    <CustomerContext.Provider
      value={{ currentCustomer, setCurrentCustomer, customers }}
    >
      {children}
    </CustomerContext.Provider>
  );
};

export function useCustomer() {
  return useContext(CustomerContext);
}

import { getProviders } from "@/lib/api";
import { createContext, useContext, useEffect, useState } from "react";

export const ProviderContext = createContext();

export const ProviderContextProvider = ({ children }) => {
  const [providers, setProviders] = useState([]);
  const [currentProvider, setCurrentProvider] = useState(null);

  useEffect(() => {
    const loadProviders = async () => {
      try {
        const result = await getProviders();
        const providersData = result.data;
        setProviders(providersData);
        if (providersData.length > 0) {
          setCurrentProvider(providersData[0]);
        }
      } catch (error) {
        console.error(error.message);
      }
    };
    loadProviders();
  }, []);

  return (
    <ProviderContext.Provider
      value={{ providers, currentProvider, setCurrentProvider }}
    >
      {children}
    </ProviderContext.Provider>
  );
};

export const useProviders = () => {
  return useContext(ProviderContext);
};

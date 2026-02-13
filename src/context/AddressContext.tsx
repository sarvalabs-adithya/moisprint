"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

interface AddressContextType {
  address: string | null;
  mnemonic: string | null;
  connect: (mnemonic: string, address: string) => void;
  disconnect: () => void;
}

const AddressContext = createContext<AddressContextType>({
  address: null,
  mnemonic: null,
  connect: () => {},
  disconnect: () => {},
});

export function useAddress() {
  return useContext(AddressContext);
}

const STORAGE_KEY = "moi-sprint-address";
const MNEMONIC_KEY = "moi-sprint-mnemonic";

export function AddressProvider({ children }: { children: ReactNode }) {
  const [address, setAddressState] = useState<string | null>(null);
  const [mnemonic, setMnemonicState] = useState<string | null>(null);

  // Hydrate from localStorage
  useEffect(() => {
    const storedAddr = localStorage.getItem(STORAGE_KEY);
    const storedMn = localStorage.getItem(MNEMONIC_KEY);
    if (storedAddr) setAddressState(storedAddr);
    if (storedMn) setMnemonicState(storedMn);
  }, []);

  const connect = useCallback((mn: string, addr: string) => {
    setAddressState(addr);
    setMnemonicState(mn);
    localStorage.setItem(STORAGE_KEY, addr);
    localStorage.setItem(MNEMONIC_KEY, mn);
  }, []);

  const disconnect = useCallback(() => {
    setAddressState(null);
    setMnemonicState(null);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(MNEMONIC_KEY);
  }, []);

  return (
    <AddressContext.Provider value={{ address, mnemonic, connect, disconnect }}>
      {children}
    </AddressContext.Provider>
  );
}

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  tablesDB,
  Query,
  DB_ID,
  ORDERS_TABLE,
  PROFILES_TABLE,
} from "../../lib/appwrite";

const OpsContext = createContext(null);

export function OpsProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const queries = [Query.orderDesc("$createdAt"), Query.limit(100)];
      const [o, p] = await Promise.all([
        tablesDB.listRows({ databaseId: DB_ID, tableId: ORDERS_TABLE, queries }),
        tablesDB.listRows({ databaseId: DB_ID, tableId: PROFILES_TABLE, queries }),
      ]);
      setOrders(o.rows);
      setProfiles(p.rows);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const updateOrderStatus = async (id, status) => {
    setOrders((prev) => prev.map((o) => (o.$id === id ? { ...o, status } : o)));
    try {
      await tablesDB.updateRow({
        databaseId: DB_ID,
        tableId: ORDERS_TABLE,
        rowId: id,
        data: { status },
      });
    } catch (err) {
      setError(err.message);
      await load();
    }
  };

  const deleteProfile = async (id) => {
    await tablesDB.deleteRow({ databaseId: DB_ID, tableId: PROFILES_TABLE, rowId: id });
    await load();
  };

  const totalSales = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);

  return (
    <OpsContext.Provider
      value={{ orders, profiles, loading, error, totalSales, updateOrderStatus, deleteProfile }}
    >
      {children}
    </OpsContext.Provider>
  );
}

export function useOps() {
  return useContext(OpsContext);
}
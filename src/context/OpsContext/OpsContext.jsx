
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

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
    setLoading(true);

    const queries = [
      Query.orderDesc("$createdAt"),
      Query.limit(100),
    ];

    const results = await Promise.allSettled([
      tablesDB.listRows({
        databaseId: DB_ID,
        tableId: ORDERS_TABLE,
        queries,
      }),
      tablesDB.listRows({
        databaseId: DB_ID,
        tableId: PROFILES_TABLE,
        queries,
      }),
    ]);

    const errors = [];

    if (results[0].status === "fulfilled") {
      setOrders(results[0].value.rows);
    } else {
      errors.push(
        `Orders: ${results[0].reason.message}`
      );
    }

    if (results[1].status === "fulfilled") {
      setProfiles(results[1].value.rows);
    } else {
      errors.push(
        `Profiles: ${results[1].reason.message}`
      );
    }

    setError(errors.join(" | "));
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const updateOrderStatus = async (id, status) => {
    try {
      await tablesDB.updateRow({
        databaseId: DB_ID,
        tableId: ORDERS_TABLE,
        rowId: id,
        data: { status },
      });

      await load();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteProfile = async (id) => {
    try {
      await tablesDB.deleteRow({
        databaseId: DB_ID,
        tableId: PROFILES_TABLE,
        rowId: id,
      });

      await load();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const totalSales = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  return (
    <OpsContext.Provider
      value={{
        orders,
        profiles,
        loading,
        error,
        totalSales,
        updateOrderStatus,
        deleteProfile,
        refresh: load,
      }}
    >
      {children}
    </OpsContext.Provider>
  );
}

export function useOps() {
  return useContext(OpsContext);
}

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  tablesDB,
  ID,
  Query,
  DB_ID,
  CATEGORIES_TABLE,
  PRODUCTS_TABLE,
} from "../../lib/appwrite";

const CatalogContext = createContext(null);

export function CatalogProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const queries = [Query.orderAsc("$createdAt"), Query.limit(100)];
      const [c, p] = await Promise.all([
        tablesDB.listRows({ databaseId: DB_ID, tableId: CATEGORIES_TABLE, queries }),
        tablesDB.listRows({ databaseId: DB_ID, tableId: PRODUCTS_TABLE, queries }),
      ]);
      setCategories(c.rows);
      setProducts(p.rows);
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

  /* ---------- Admin: create (always starts as "pending") ---------- */
  const addCategory = async (data) => {
    await tablesDB.createRow({
      databaseId: DB_ID,
      tableId: CATEGORIES_TABLE,
      rowId: ID.unique(),
      data: { ...data, status: "pending" },
    });
    await load();
  };

  const addProduct = async (data) => {
    await tablesDB.createRow({
      databaseId: DB_ID,
      tableId: PRODUCTS_TABLE,
      rowId: ID.unique(),
      data: { ...data, rating: 5, status: "pending" },
    });
    await load();
  };

  /* ---------- Super admin: approve / unpublish / delete ---------- */
  const updateStatus = async (tableId, id, status) => {
    await tablesDB.updateRow({ databaseId: DB_ID, tableId, rowId: id, data: { status } });
    await load();
  };

  const setCategoryStatus = (id, status) => updateStatus(CATEGORIES_TABLE, id, status);
  const setProductStatus = (id, status) => updateStatus(PRODUCTS_TABLE, id, status);

  const deleteProduct = async (id) => {
    await tablesDB.deleteRow({ databaseId: DB_ID, tableId: PRODUCTS_TABLE, rowId: id });
    await load();
  };

  // Deleting a category also deletes the products inside it
  const deleteCategory = async (id) => {
    const children = products.filter((p) => p.categoryId === id);
    for (const p of children) {
      await tablesDB.deleteRow({ databaseId: DB_ID, tableId: PRODUCTS_TABLE, rowId: p.$id });
    }
    await tablesDB.deleteRow({ databaseId: DB_ID, tableId: CATEGORIES_TABLE, rowId: id });
    await load();
  };

  /* ---------- Helpers ---------- */
  const countProducts = (categoryId) =>
    products.filter((p) => p.categoryId === categoryId).length;

  const getCategoryName = (id) => categories.find((c) => c.$id === id)?.name ?? "Unknown";

  const pendingCategories = categories.filter((c) => c.status === "pending");
  const pendingProducts = products.filter((p) => p.status === "pending");
  const pendingCount = pendingCategories.length + pendingProducts.length;

  return (
    <CatalogContext.Provider
      value={{
        categories,
        products,
        loading,
        error,
        reload: load,
        addCategory,
        addProduct,
        setCategoryStatus,
        setProductStatus,
        deleteCategory,
        deleteProduct,
        countProducts,
        getCategoryName,
        pendingCategories,
        pendingProducts,
        pendingCount,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog() {
  return useContext(CatalogContext);
}
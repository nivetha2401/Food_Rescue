import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEMO_USERS, INITIAL_LISTINGS, PARTNER_NGOS } from '../data/mockData';
import { foodRescueApi } from '../services/api';

const FoodRescueContext = createContext(null);

const USER_KEY = 'fr_user_v1';

export function FoodRescueProvider({ children }) {
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [ngos, setNgos] = useState(PARTNER_NGOS);
  const [auditLogs, setAuditLogs] = useState([]);
  const [dbHealth, setDbHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(USER_KEY);
      return saved ? JSON.parse(saved) : DEMO_USERS[1];
    } catch {
      return DEMO_USERS[1];
    }
  });

  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  };

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(USER_KEY);
      }
    } catch {
      // ignore
    }
  }, [currentUser]);

  const refreshData = useCallback(async () => {
    try {
      const [healthRes, listingsRes, ngosRes, analyticsRes] = await Promise.all([
        foodRescueApi.getHealth(),
        foodRescueApi.getListings(),
        foodRescueApi.getNgos(),
        foodRescueApi.getAnalytics(),
      ]);
      setDbHealth(healthRes);
      setListings(listingsRes);
      setNgos(ngosRes);
      setAuditLogs(analyticsRes.auditLogs || []);
    } catch (err) {
      setDbHealth({ ok: false, message: err.message });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const addListing = async (formData) => {
    try {
      const created = await foodRescueApi.createListing({
        ...formData,
        quantityKg: Number(formData.quantityKg),
        estimatedMeals:
          Number(formData.estimatedMeals) || Math.round(Number(formData.quantityKg) * 2.5),
        hoursRemaining: Number(formData.hoursRemaining) || 4,
        donorName: formData.donorName?.trim() || currentUser?.organization || 'Partner Donor',
      });
      await refreshData();
      showToast(`Batch ${created.id} saved to Oracle DB & published live.`);
      return created;
    } catch (err) {
      showToast(err.message || 'Failed to save listing to Oracle DB.', 'error');
      throw err;
    }
  };

  const claimListing = async (listingId, ngoName, volunteerName) => {
    try {
      const targetNgo = ngoName || currentUser?.organization || 'Hope Haven Shelter';
      const updated = await foodRescueApi.claimListing(listingId, {
        ngoName: targetNgo,
        volunteerName: volunteerName || 'Unassigned (Pending Dispatch)',
      });
      await refreshData();
      showToast(`Batch ${updated.id} claimed for ${targetNgo} in Oracle DB.`);
      return updated;
    } catch (err) {
      showToast(err.message || 'Failed to claim batch.', 'error');
      throw err;
    }
  };

  const advanceDeliveryStatus = async (listingId, nextStatus, volunteerName) => {
    try {
      const updated = await foodRescueApi.updateDeliveryStatus(
        listingId,
        nextStatus,
        volunteerName || currentUser?.name
      );
      await refreshData();
      showToast(`Batch ${updated.id} updated to "${nextStatus}" in Oracle DB.`);
      return updated;
    } catch (err) {
      showToast(err.message || 'Failed to update status.', 'error');
      throw err;
    }
  };

  const switchRole = async (role) => {
    try {
      const res = await foodRescueApi.login({ role, quickDemo: true });
      if (res.token) localStorage.setItem('fr_token', res.token);
      setCurrentUser(res.user);
      showToast(`Switched active view to ${res.user.role} (${res.user.organization}).`, 'info');
    } catch {
      const matched = DEMO_USERS.find((u) => u.role === role);
      if (matched) {
        setCurrentUser(matched);
        showToast(`Switched active view to ${matched.role} (${matched.organization}).`, 'info');
      }
    }
  };

  const loginUser = async ({ email, password, role, quickDemo = false }) => {
    try {
      const res = await foodRescueApi.login({ email, password, role, quickDemo });
      if (res.token) localStorage.setItem('fr_token', res.token);
      setCurrentUser(res.user);
      showToast(`Signed in as ${res.user.name} (${res.user.role}).`);
      return res.user;
    } catch (err) {
      showToast(err.message || 'Sign in failed.', 'error');
      throw err;
    }
  };

  const registerUser = async ({ name, email, password, role, organization, area }) => {
    try {
      const res = await foodRescueApi.register({
        name,
        email,
        password,
        role,
        organization,
        area,
      });
      if (res.token) localStorage.setItem('fr_token', res.token);
      setCurrentUser(res.user);
      showToast(`Registered ${res.user.organization} in Oracle USERS table.`);
      return res.user;
    } catch (err) {
      showToast(err.message || 'Registration failed.', 'error');
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('fr_token');
    setCurrentUser(null);
    showToast('Signed out of Food Rescue workspace.', 'info');
  };

  const resetDemoData = async () => {
    try {
      await foodRescueApi.resetDemo();
      await refreshData();
      showToast('Oracle sample batches restored.', 'info');
    } catch (err) {
      showToast(err.message || 'Could not reset sample batches.', 'error');
    }
  };

  const stats = useMemo(() => {
    const totalKg = listings.reduce((sum, item) => sum + Number(item.quantityKg || 0), 0);
    const totalMeals = listings.reduce((sum, item) => sum + Number(item.estimatedMeals || 0), 0);
    const availableCount = listings.filter((i) => i.status === 'Available').length;
    const activeTransitCount = listings.filter(
      (i) => i.status === 'Claimed' || i.status === 'In Transit'
    ).length;
    const deliveredCount = listings.filter((i) => i.status === 'Delivered').length;
    const co2SavedKg = Math.round(totalKg * 2.5);

    return {
      totalKg,
      totalMeals,
      availableCount,
      activeTransitCount,
      deliveredCount,
      co2SavedKg,
      partnerNgosCount: ngos.length,
    };
  }, [listings, ngos]);

  return (
    <FoodRescueContext.Provider
      value={{
        listings,
        ngos,
        auditLogs,
        dbHealth,
        loading,
        currentUser,
        stats,
        toast,
        refreshData,
        addListing,
        claimListing,
        advanceDeliveryStatus,
        switchRole,
        loginUser,
        registerUser,
        logout,
        resetDemoData,
        dismissToast: () => setToast(null),
      }}
    >
      {children}
    </FoodRescueContext.Provider>
  );
}

export function useFoodRescue() {
  const ctx = useContext(FoodRescueContext);
  if (!ctx) throw new Error('useFoodRescue must be used within FoodRescueProvider');
  return ctx;
}

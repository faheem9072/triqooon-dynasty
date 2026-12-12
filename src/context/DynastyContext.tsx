import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  SiteSettings,
  Founder,
  Venture,
  ApproachStep,
  FutureCategory,
  Principle,
  Inquiry
} from '../types';
import {
  INITIAL_SETTINGS,
  INITIAL_FOUNDERS,
  INITIAL_VENTURES,
  INITIAL_APPROACH,
  INITIAL_FUTURE_CATEGORIES,
  INITIAL_PRINCIPLES,
  INITIAL_INQUIRIES
} from '../data/initialData';

interface DynastyContextType {
  settings: SiteSettings;
  founders: Founder[];
  ventures: Venture[];
  approach: ApproachStep[];
  futureCategories: FutureCategory[];
  principles: Principle[];
  inquiries: Inquiry[];
  isAdminLoggedIn: boolean;
  loginAdmin: (pass: string) => boolean;
  logoutAdmin: () => void;
  updateSettings: (newSettings: Partial<SiteSettings>) => void;
  updateFounder: (id: string, updated: Partial<Founder>) => void;
  addVenture: (venture: Omit<Venture, 'id' | 'slug'>) => void;
  updateVenture: (id: string, updated: Partial<Venture>) => void;
  deleteVenture: (id: string) => void;
  addCategory: (category: FutureCategory) => void;
  updateCategory: (id: string, updated: Partial<FutureCategory>) => void;
  deleteCategory: (id: string) => void;
  submitInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => Promise<boolean>;
  updateInquiryStatus: (id: string, status: 'unread' | 'read' | 'archived') => void;
  deleteInquiry: (id: string) => void;
  resetToDefaults: () => void;
  exportDataJson: () => string;
  importDataJson: (jsonStr: string) => boolean;
}

const DynastyContext = createContext<DynastyContextType | undefined>(undefined);

const ADMIN_PASS_KEY = 'triqooon_admin_auth';
const SETTINGS_KEY = 'triqooon_settings_v6';
const FOUNDERS_KEY = 'triqooon_founders_v5';
const VENTURES_KEY = 'triqooon_ventures_v5';
const CATEGORIES_KEY = 'triqooon_categories_v5';
const INQUIRIES_KEY = 'triqooon_inquiries_v5';

export const DynastyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem(SETTINGS_KEY);
    return saved ? { ...INITIAL_SETTINGS, ...JSON.parse(saved) } : INITIAL_SETTINGS;
  });

  const [founders, setFounders] = useState<Founder[]>(() => {
    const saved = localStorage.getItem(FOUNDERS_KEY);
    return saved ? JSON.parse(saved) : INITIAL_FOUNDERS;
  });

  const [ventures, setVentures] = useState<Venture[]>(() => {
    const saved = localStorage.getItem(VENTURES_KEY);
    return saved ? JSON.parse(saved) : INITIAL_VENTURES;
  });

  const [futureCategories, setFutureCategories] = useState<FutureCategory[]>(() => {
    const saved = localStorage.getItem(CATEGORIES_KEY);
    return saved ? JSON.parse(saved) : INITIAL_FUTURE_CATEGORIES;
  });

  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = localStorage.getItem(INQUIRIES_KEY);
    return saved ? JSON.parse(saved) : INITIAL_INQUIRIES;
  });

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem(ADMIN_PASS_KEY) === 'authenticated';
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(FOUNDERS_KEY, JSON.stringify(founders));
  }, [founders]);

  useEffect(() => {
    localStorage.setItem(VENTURES_KEY, JSON.stringify(ventures));
  }, [ventures]);

  useEffect(() => {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(futureCategories));
  }, [futureCategories]);

  useEffect(() => {
    localStorage.setItem(INQUIRIES_KEY, JSON.stringify(inquiries));
  }, [inquiries]);

  // Admin Auth
  const loginAdmin = (pass: string): boolean => {
    // Default pass is "triqooon" or "dynasty2026"
    if (pass === 'dynasty2026' || pass === 'triqooon' || pass === 'triaqoon') {
      localStorage.setItem(ADMIN_PASS_KEY, 'authenticated');
      setIsAdminLoggedIn(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    localStorage.removeItem(ADMIN_PASS_KEY);
    setIsAdminLoggedIn(false);
  };

  // Updaters
  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const updateFounder = (id: string, updated: Partial<Founder>) => {
    setFounders(prev => prev.map(f => f.id === id ? { ...f, ...updated } : f));
  };

  const addVenture = (ventureData: Omit<Venture, 'id' | 'slug'>) => {
    const slug = ventureData.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const newVenture: Venture = {
      ...ventureData,
      id: `venture-${Date.now()}`,
      slug: slug || `venture-${Date.now()}`
    };
    setVentures(prev => [newVenture, ...prev]);
  };

  const updateVenture = (id: string, updated: Partial<Venture>) => {
    setVentures(prev => prev.map(v => v.id === id ? { ...v, ...updated } : v));
  };

  const deleteVenture = (id: string) => {
    setVentures(prev => prev.filter(v => v.id !== id));
  };

  const addCategory = (category: FutureCategory) => {
    setFutureCategories(prev => [...prev, category]);
  };

  const updateCategory = (id: string, updated: Partial<FutureCategory>) => {
    setFutureCategories(prev => prev.map(c => c.id === id ? { ...c, ...updated } : c));
  };

  const deleteCategory = (id: string) => {
    setFutureCategories(prev => prev.filter(c => c.id !== id));
  };

  const submitInquiry = async (inquiryData: Omit<Inquiry, 'id' | 'createdAt' | 'status'>): Promise<boolean> => {
    const newInquiry: Inquiry = {
      ...inquiryData,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'unread'
    };
    setInquiries(prev => [newInquiry, ...prev]);
    return true;
  };

  const updateInquiryStatus = (id: string, status: 'unread' | 'read' | 'archived') => {
    setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status } : inq));
  };

  const deleteInquiry = (id: string) => {
    setInquiries(prev => prev.filter(inq => inq.id !== id));
  };

  const resetToDefaults = () => {
    setSettings(INITIAL_SETTINGS);
    setFounders(INITIAL_FOUNDERS);
    setVentures(INITIAL_VENTURES);
    setFutureCategories(INITIAL_FUTURE_CATEGORIES);
    setInquiries(INITIAL_INQUIRIES);
    localStorage.removeItem(SETTINGS_KEY);
    localStorage.removeItem(FOUNDERS_KEY);
    localStorage.removeItem(VENTURES_KEY);
    localStorage.removeItem(CATEGORIES_KEY);
    localStorage.removeItem(INQUIRIES_KEY);
  };

  const exportDataJson = (): string => {
    const payload = {
      settings,
      founders,
      ventures,
      futureCategories,
      inquiries,
      exportedAt: new Date().toISOString()
    };
    return JSON.stringify(payload, null, 2);
  };

  const importDataJson = (jsonStr: string): boolean => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.settings) setSettings(data.settings);
      if (data.founders) setFounders(data.founders);
      if (data.ventures) setVentures(data.ventures);
      if (data.futureCategories) setFutureCategories(data.futureCategories);
      return true;
    } catch (e) {
      console.error("Failed to parse JSON import", e);
      return false;
    }
  };

  return (
    <DynastyContext.Provider
      value={{
        settings,
        founders,
        ventures,
        approach: INITIAL_APPROACH,
        futureCategories,
        principles: INITIAL_PRINCIPLES,
        inquiries,
        isAdminLoggedIn,
        loginAdmin,
        logoutAdmin,
        updateSettings,
        updateFounder,
        addVenture,
        updateVenture,
        deleteVenture,
        addCategory,
        updateCategory,
        deleteCategory,
        submitInquiry,
        updateInquiryStatus,
        deleteInquiry,
        resetToDefaults,
        exportDataJson,
        importDataJson
      }}
    >
      {children}
    </DynastyContext.Provider>
  );
};

export const useDynasty = () => {
  const context = useContext(DynastyContext);
  if (!context) {
    throw new Error('useDynasty must be used within a DynastyProvider');
  }
  return context;
};

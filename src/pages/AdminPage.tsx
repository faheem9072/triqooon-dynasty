import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  Key,
  LogOut,
  Layers,
  Users,
  Settings as SettingsIcon,
  Inbox,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  RotateCcw,
  Download,
  Upload,
  ExternalLink,
  Save,
  Eye,
  Mail,
  AlertCircle
} from 'lucide-react';
import { useDynasty } from '../context/DynastyContext';
import { Venture, Founder, FutureCategory, VentureStatus } from '../types';

export const AdminPage: React.FC = () => {
  const {
    settings,
    founders,
    ventures,
    futureCategories,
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
    deleteCategory,
    updateInquiryStatus,
    deleteInquiry,
    resetToDefaults,
    exportDataJson,
    importDataJson
  } = useDynasty();

  // Login form state
  const [passcode, setPasscode] = useState('');
  const [loginError, setLoginError] = useState('');

  // Active admin tab: 'ventures' | 'founders' | 'categories' | 'site-text' | 'inquiries' | 'backup'
  const [activeTab, setActiveTab] = useState<'ventures' | 'founders' | 'categories' | 'site-text' | 'inquiries' | 'backup'>('ventures');

  // Notification toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Venture modal / form state
  const [isVentureModalOpen, setIsVentureModalOpen] = useState(false);
  const [editingVentureId, setEditingVentureId] = useState<string | null>(null);
  const [ventureForm, setVentureForm] = useState<Omit<Venture, 'id' | 'slug'>>({
    name: '',
    tagline: '',
    category: 'Digital Services',
    status: 'In Development',
    shortDescription: '',
    fullDescription: '',
    services: [''],
    previewImage: '',
    websiteUrl: '',
    foundedYear: '2026',
    highlights: ['']
  });

  // Founder edit state
  const [editingFounder, setEditingFounder] = useState<Founder | null>(null);

  // New Category state
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [newCatFocus, setNewCatFocus] = useState('');

  // Site settings draft state
  const [settingsDraft, setSettingsDraft] = useState(settings);

  // Import JSON input
  const [jsonInput, setJsonInput] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAdmin(passcode);
    if (!success) {
      setLoginError('Invalid Passcode. (Hint: "dynasty2026" or "triqooon")');
    } else {
      setLoginError('');
      showToast('Authenticated into TRIQOOON Executive Console.');
    }
  };

  // Open Add Venture
  const handleOpenAddVenture = () => {
    setEditingVentureId(null);
    setVentureForm({
      name: '',
      tagline: '',
      category: 'Digital Services',
      status: 'In Development',
      shortDescription: '',
      fullDescription: '',
      services: ['Custom Business Platforms', 'Digital Execution Engine'],
      previewImage: '',
      websiteUrl: '',
      foundedYear: '2026',
      highlights: ['Scalable Model', 'Multi-Venture Synergy']
    });
    setIsVentureModalOpen(true);
  };

  // Open Edit Venture
  const handleOpenEditVenture = (v: Venture) => {
    setEditingVentureId(v.id);
    setVentureForm({
      name: v.name,
      tagline: v.tagline,
      category: v.category,
      status: v.status,
      shortDescription: v.shortDescription,
      fullDescription: v.fullDescription,
      services: v.services.length > 0 ? v.services : [''],
      previewImage: v.previewImage || '',
      websiteUrl: v.websiteUrl || '',
      foundedYear: v.foundedYear || '2026',
      highlights: v.highlights || ['']
    });
    setIsVentureModalOpen(true);
  };

  // Save Venture
  const handleSaveVenture = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ventureForm.name) return;

    const cleanedServices = ventureForm.services.filter(s => s.trim() !== '');
    const cleanedHighlights = (ventureForm.highlights || []).filter(h => h.trim() !== '');

    if (editingVentureId) {
      updateVenture(editingVentureId, {
        ...ventureForm,
        services: cleanedServices,
        highlights: cleanedHighlights
      });
      showToast(`Updated venture "${ventureForm.name}".`);
    } else {
      addVenture({
        ...ventureForm,
        services: cleanedServices,
        highlights: cleanedHighlights
      });
      showToast(`Added new venture "${ventureForm.name}".`);
    }
    setIsVentureModalOpen(false);
  };

  // Save Founder
  const handleSaveFounder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFounder) return;
    updateFounder(editingFounder.id, editingFounder);
    setEditingFounder(null);
    showToast(`Updated founder dossier for ${editingFounder.name}.`);
  };

  // Save Settings
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(settingsDraft);
    showToast('Updated group statements & site copy.');
  };

  // Add Category
  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName) return;
    const focusArr = newCatFocus.split(',').map(s => s.trim()).filter(Boolean);
    const cat: FutureCategory = {
      id: `cat-${Date.now()}`,
      name: newCatName,
      description: newCatDesc,
      focusAreas: focusArr.length > 0 ? focusArr : ['Strategic Vector'],
      iconName: 'Sparkles'
    };
    addCategory(cat);
    setNewCatName('');
    setNewCatDesc('');
    setNewCatFocus('');
    showToast(`Added industry category "${cat.name}".`);
  };

  // Handle Export / Import
  const handleExport = () => {
    const json = exportDataJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `triqooon-dynasty-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast('Downloaded website backup JSON.');
  };

  const handleImport = (e: React.FormEvent) => {
    e.preventDefault();
    const success = importDataJson(jsonInput);
    if (success) {
      setJsonInput('');
      showToast('Successfully imported database configuration.');
    } else {
      alert('Invalid JSON format.');
    }
  };

  // If Not Authenticated, show Login Screen
  if (!isAdminLoggedIn) {
    return (
      <div className="pt-36 pb-24 min-h-screen bg-dynasty-950 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md p-8 rounded-sm bg-dynasty-900 border border-dynasty-gold/30 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-dynasty-gold-dark via-dynasty-gold to-dynasty-gold-light" />

          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-sm bg-dynasty-950 border border-dynasty-gold/50 flex items-center justify-center mx-auto mb-4 text-dynasty-gold">
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="font-display font-bold text-2xl uppercase tracking-wider text-white">
              TRIQOOON EXECUTIVE
            </h1>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-dynasty-gold">
              Dynasty Management Console
            </span>
            <p className="text-xs text-zinc-400 font-light mt-2">
              Authorized founder & governance access only.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {loginError && (
              <div className="p-3 bg-red-950/70 border border-red-800 text-red-300 text-xs rounded-sm flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-1.5">
                Executive Security Keycode
              </label>
              <div className="relative">
                <Key className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="Enter Passcode..."
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-dynasty-gold"
                />
              </div>
              <p className="text-[10px] text-zinc-500 font-mono mt-1">
                Default keycode: <code className="text-dynasty-gold">dynasty2026</code> or <code className="text-dynasty-gold">triqooon</code>
              </p>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-dynasty-gold-light via-dynasty-gold to-dynasty-gold-dark text-dynasty-950 font-semibold text-xs uppercase tracking-[0.2em] rounded-sm hover:brightness-110 shadow-lg"
            >
              Verify Authority
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 bg-dynasty-950 min-h-screen">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-dynasty-900 border border-dynasty-gold/60 text-dynasty-gold-light px-4 py-3 rounded-sm shadow-2xl flex items-center space-x-2 text-xs font-mono">
          <CheckCircle2 className="w-4 h-4 text-dynasty-gold" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 border-b border-zinc-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded bg-dynasty-900 border border-dynasty-gold/30 text-dynasty-gold-light text-[10px] font-mono uppercase tracking-[0.25em]">
              <Shield className="w-3 h-3 text-dynasty-gold" />
              <span>Sovereign Executive Mode</span>
            </div>
            <h1 className="font-display font-bold text-2xl uppercase tracking-wider text-white mt-1">
              TRIQOOON DYNASTY MANAGEMENT CONSOLE
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleExport}
              className="px-3 py-1.5 bg-dynasty-900 border border-zinc-800 text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white rounded-sm flex items-center space-x-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>

            <button
              onClick={logoutAdmin}
              className="px-3 py-1.5 bg-red-950/60 border border-red-800/80 text-xs font-mono uppercase tracking-wider text-red-300 hover:bg-red-900/60 rounded-sm flex items-center space-x-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Console Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t border-zinc-800/80">
          {[
            { id: 'ventures', label: `Ventures (${ventures.length})`, icon: Layers },
            { id: 'founders', label: `Founders (${founders.length})`, icon: Users },
            { id: 'categories', label: `Industry Sectors (${futureCategories.length})`, icon: Plus },
            { id: 'site-text', label: 'Brand Copy & Statements', icon: SettingsIcon },
            { id: 'inquiries', label: `Transmissions (${inquiries.length})`, icon: Inbox },
            { id: 'backup', label: 'Data & Backup', icon: RotateCcw },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-sm text-xs font-mono uppercase tracking-wider flex items-center space-x-2 transition-all ${
                  isActive
                    ? 'bg-dynasty-gold text-dynasty-950 font-bold shadow'
                    : 'bg-dynasty-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Console Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* ================= VENTURES TAB ================= */}
        {activeTab === 'ventures' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-display font-bold text-xl uppercase text-white">
                  Group Ventures Management
                </h2>
                <p className="text-xs text-zinc-400 font-light">
                  Add, modify, change status, or remove brand ventures across the Dynasty.
                </p>
              </div>
              <button
                onClick={handleOpenAddVenture}
                className="px-4 py-2 bg-dynasty-gold text-dynasty-950 font-semibold text-xs font-mono uppercase tracking-wider rounded-sm flex items-center space-x-2 hover:brightness-110 shadow"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Venture</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ventures.map(v => (
                <div
                  key={v.id}
                  className="p-5 rounded-sm bg-dynasty-900 border border-zinc-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-dynasty-gold">
                        {v.category}
                      </span>
                      <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                        v.status === 'Active'
                          ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                          : v.status === 'In Development'
                          ? 'bg-amber-950 text-amber-300 border-amber-800'
                          : 'bg-zinc-800 text-zinc-300 border-zinc-700'
                      }`}>
                        {v.status}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg uppercase text-white mb-1">
                      {v.name}
                    </h3>
                    <p className="text-xs text-zinc-400 font-light mb-4 line-clamp-2">
                      {v.shortDescription}
                    </p>

                    <div className="space-y-1 mb-4">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase">Offerings:</span>
                      <div className="text-[11px] text-zinc-300">
                        {v.services.slice(0, 2).join(' • ')}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                    <button
                      onClick={() => handleOpenEditVenture(v)}
                      className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-mono uppercase rounded-sm flex items-center space-x-1.5"
                    >
                      <Edit2 className="w-3 h-3" />
                      <span>Edit</span>
                    </button>

                    <button
                      onClick={() => {
                        if (confirm(`Delete venture "${v.name}"?`)) {
                          deleteVenture(v.id);
                          showToast(`Deleted ${v.name}`);
                        }
                      }}
                      className="p-1.5 text-zinc-500 hover:text-red-400 rounded transition-colors"
                      title="Delete Venture"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= FOUNDERS TAB ================= */}
        {activeTab === 'founders' && (
          <div className="space-y-8">
            <div>
              <h2 className="font-display font-bold text-xl uppercase text-white">
                Founders Profile Management
              </h2>
              <p className="text-xs text-zinc-400 font-light">
                Update biographies, roles, individual stories, and philosophies for Rahmatullah, Faheem, and Refnise.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {founders.map((f, idx) => (
                <div
                  key={f.id}
                  className="p-6 rounded-sm bg-dynasty-900 border border-zinc-800 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-mono uppercase text-dynasty-gold block mb-1">
                      Pillar 0{idx + 1}
                    </span>
                    <h3 className="font-display font-bold text-2xl uppercase text-white mb-1">
                      {f.name}
                    </h3>
                    <p className="text-xs font-mono text-zinc-400 mb-4">
                      {f.role}
                    </p>

                    <div className="space-y-3 mb-6">
                      <div>
                        <span className="text-[10px] uppercase font-mono text-zinc-500 block">Bio Placeholder:</span>
                        <p className="text-xs text-zinc-300 font-light line-clamp-3">{f.bio}</p>
                      </div>

                      <div className="p-3 bg-dynasty-950 border border-zinc-800 rounded-sm">
                        <span className="text-[10px] uppercase font-mono text-dynasty-gold block">Philosophy:</span>
                        <p className="text-xs italic text-zinc-300 font-serif">"{f.philosophy}"</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setEditingFounder({ ...f })}
                    className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-xs font-mono uppercase text-zinc-200 rounded-sm flex items-center justify-center space-x-1.5"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit Founder Details</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= CATEGORIES TAB ================= */}
        {activeTab === 'categories' && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="font-display font-bold text-xl uppercase text-white">
                  Industry & Future Sectors
                </h2>
                <p className="text-xs text-zinc-400 font-light">
                  Manage potential expansion categories for future venture exploration.
                </p>
              </div>
            </div>

            {/* Add Category Form */}
            <form onSubmit={handleAddCategory} className="p-6 bg-dynasty-900 border border-zinc-800 rounded-sm space-y-4">
              <h3 className="text-xs font-mono uppercase text-dynasty-gold tracking-wider">
                Add New Industry Sector
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Category Name (e.g. Artificial Intelligence)"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-dynasty-gold"
                />
                <input
                  type="text"
                  placeholder="Short Description..."
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  className="px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-dynasty-gold"
                />
                <input
                  type="text"
                  placeholder="Focus areas (comma separated)"
                  value={newCatFocus}
                  onChange={(e) => setNewCatFocus(e.target.value)}
                  className="px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-dynasty-gold"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-dynasty-gold text-dynasty-950 font-bold text-xs font-mono uppercase rounded-sm"
              >
                Save Category
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {futureCategories.map(cat => (
                <div key={cat.id} className="p-5 bg-dynasty-900 border border-zinc-800 rounded-sm flex justify-between items-start">
                  <div>
                    <h4 className="font-display font-bold text-base uppercase text-white">{cat.name}</h4>
                    <p className="text-xs text-zinc-400 font-light mt-1">{cat.description}</p>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {cat.focusAreas.map((f, i) => (
                        <span key={i} className="text-[10px] font-mono px-2 py-0.5 bg-dynasty-950 text-zinc-300 rounded border border-zinc-800">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      if (confirm(`Remove category "${cat.name}"?`)) {
                        deleteCategory(cat.id);
                        showToast(`Removed category ${cat.name}`);
                      }
                    }}
                    className="p-1 text-zinc-500 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= SITE TEXT & STATEMENTS TAB ================= */}
        {activeTab === 'site-text' && (
          <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
            <div>
              <h2 className="font-display font-bold text-xl uppercase text-white">
                Brand Foundation & Website Copy
              </h2>
              <p className="text-xs text-zinc-400 font-light">
                Edit headlines, brand declarations, vision statements, contact email, and social media handles.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 p-6 bg-dynasty-900 border border-zinc-800 rounded-sm">
              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={settingsDraft.brandName}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, brandName: e.target.value })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Primary Statement
                </label>
                <input
                  type="text"
                  value={settingsDraft.primaryStatement}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, primaryStatement: e.target.value })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Secondary Statement
                </label>
                <input
                  type="text"
                  value={settingsDraft.secondaryStatement}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, secondaryStatement: e.target.value })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Brand Philosophy
                </label>
                <input
                  type="text"
                  value={settingsDraft.philosophy}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, philosophy: e.target.value })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Hero Supporting Copy
                </label>
                <textarea
                  rows={2}
                  value={settingsDraft.heroSupportingText}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, heroSupportingText: e.target.value })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Home — Short Intro
                </label>
                <textarea
                  rows={2}
                  value={settingsDraft.shortIntro}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, shortIntro: e.target.value })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  About Us Summary
                </label>
                <textarea
                  rows={2}
                  value={settingsDraft.aboutSummary}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, aboutSummary: e.target.value })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Our Mission
                </label>
                <textarea
                  rows={2}
                  value={settingsDraft.missionStatement}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, missionStatement: e.target.value })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Our Vision
                </label>
                <textarea
                  rows={2}
                  value={settingsDraft.visionMainStatement}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, visionMainStatement: e.target.value })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Registered Office Address
                </label>
                <input
                  type="text"
                  value={settingsDraft.contactAddress}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, contactAddress: e.target.value })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Contact Phone
                </label>
                <input
                  type="text"
                  value={settingsDraft.contactPhone}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, contactPhone: e.target.value })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Official Contact Email
                </label>
                <input
                  type="text"
                  value={settingsDraft.contactEmail}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, contactEmail: e.target.value })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Working Hours
                </label>
                <input
                  type="text"
                  value={settingsDraft.workingHours}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, workingHours: e.target.value })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Twitter / X URL
                </label>
                <input
                  type="text"
                  value={settingsDraft.socialLinks.twitter || ''}
                  onChange={(e) => setSettingsDraft({
                    ...settingsDraft,
                    socialLinks: { ...settingsDraft.socialLinks, twitter: e.target.value }
                  })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  LinkedIn URL
                </label>
                <input
                  type="text"
                  value={settingsDraft.socialLinks.linkedin || ''}
                  onChange={(e) => setSettingsDraft({
                    ...settingsDraft,
                    socialLinks: { ...settingsDraft.socialLinks, linkedin: e.target.value }
                  })}
                  className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-dynasty-gold text-dynasty-950 font-bold text-xs font-mono uppercase tracking-wider rounded-sm flex items-center space-x-2 hover:brightness-110 shadow-lg"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </form>
        )}

        {/* ================= TRANSMISSIONS / INQUIRIES TAB ================= */}
        {activeTab === 'inquiries' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display font-bold text-xl uppercase text-white">
                Executive Inquiries & Proposals
              </h2>
              <p className="text-xs text-zinc-400 font-light">
                Transmissions dispatched by potential partners and collaborators through the website.
              </p>
            </div>

            {inquiries.length === 0 ? (
              <div className="p-12 text-center bg-dynasty-900 border border-zinc-800 rounded-sm">
                <Inbox className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
                <p className="text-zinc-400 text-xs font-mono">No transmissions logged in inbox.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map(inq => (
                  <div
                    key={inq.id}
                    className={`p-6 rounded-sm border transition-all ${
                      inq.status === 'unread'
                        ? 'bg-dynasty-900/90 border-dynasty-gold/50 shadow-md'
                        : 'bg-dynasty-900/40 border-zinc-800'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 pb-3 border-b border-zinc-800">
                      <div className="flex items-center space-x-3">
                        <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                          inq.type === 'partnership'
                            ? 'bg-purple-950 text-purple-300 border-purple-800'
                            : inq.type === 'proposal'
                            ? 'bg-blue-950 text-blue-300 border-blue-800'
                            : 'bg-zinc-800 text-zinc-300 border-zinc-700'
                        }`}>
                          {inq.type}
                        </span>
                        <h4 className="font-display font-bold text-base text-white">{inq.subject}</h4>
                      </div>

                      <div className="flex items-center space-x-2 text-xs font-mono text-zinc-500">
                        <span>{new Date(inq.createdAt).toLocaleDateString()}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] ${
                          inq.status === 'unread' ? 'bg-amber-950 text-amber-300' : 'bg-zinc-800 text-zinc-400'
                        }`}>
                          {inq.status}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4 text-xs font-mono text-zinc-400">
                      <div>From: <span className="text-zinc-200">{inq.name}</span></div>
                      <div>Email: <a href={`mailto:${inq.email}`} className="text-dynasty-gold underline">{inq.email}</a></div>
                      <div>Org: <span className="text-zinc-200">{inq.organization || 'Individual'}</span></div>
                    </div>

                    <p className="text-xs text-zinc-300 font-light leading-relaxed bg-dynasty-950 p-4 rounded border border-zinc-800 mb-4">
                      {inq.message}
                    </p>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2">
                        {inq.status === 'unread' ? (
                          <button
                            onClick={() => updateInquiryStatus(inq.id, 'read')}
                            className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-mono text-[11px] rounded"
                          >
                            Mark As Read
                          </button>
                        ) : (
                          <button
                            onClick={() => updateInquiryStatus(inq.id, 'unread')}
                            className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-mono text-[11px] rounded"
                          >
                            Mark As Unread
                          </button>
                        )}
                      </div>

                      <button
                        onClick={() => {
                          if (confirm('Delete transmission?')) {
                            deleteInquiry(inq.id);
                            showToast('Deleted inquiry');
                          }
                        }}
                        className="text-zinc-500 hover:text-red-400 text-xs font-mono"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================= BACKUP & RESET TAB ================= */}
        {activeTab === 'backup' && (
          <div className="space-y-8 max-w-3xl">
            <div>
              <h2 className="font-display font-bold text-xl uppercase text-white">
                Data Management & Persistence
              </h2>
              <p className="text-xs text-zinc-400 font-light">
                Backup or restore the website state, or reset to original factory specifications.
              </p>
            </div>

            <div className="p-6 bg-dynasty-900 border border-zinc-800 rounded-sm space-y-4">
              <h3 className="text-sm font-semibold text-white">Export Website Configuration</h3>
              <p className="text-xs text-zinc-400">
                Downloads a complete JSON snapshot containing all ventures, founders, inquiries, and settings.
              </p>
              <button
                onClick={handleExport}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-mono uppercase tracking-wider rounded-sm flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Export Snapshot JSON</span>
              </button>
            </div>

            <form onSubmit={handleImport} className="p-6 bg-dynasty-900 border border-zinc-800 rounded-sm space-y-4">
              <h3 className="text-sm font-semibold text-white">Import Configuration JSON</h3>
              <p className="text-xs text-zinc-400">
                Paste JSON data to immediately restore or overwrite website contents.
              </p>
              <textarea
                rows={4}
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder='Paste JSON snapshot here...'
                className="w-full px-4 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs font-mono text-zinc-200"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-dynasty-gold text-dynasty-950 font-bold text-xs font-mono uppercase tracking-wider rounded-sm flex items-center space-x-2"
              >
                <Upload className="w-4 h-4" />
                <span>Import JSON</span>
              </button>
            </form>

            <div className="p-6 bg-red-950/30 border border-red-900/60 rounded-sm space-y-3">
              <h3 className="text-sm font-semibold text-red-300">Factory Reset</h3>
              <p className="text-xs text-red-400/80">
                Resets all ventures, founders, inquiries, and text back to the default initial data.
              </p>
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to restore defaults? All custom additions will be reset.')) {
                    resetToDefaults();
                    showToast('Website restored to initial default state.');
                  }
                }}
                className="px-4 py-2 bg-red-900 hover:bg-red-800 text-white text-xs font-mono uppercase tracking-wider rounded-sm flex items-center space-x-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset To Initial Defaults</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ================= VENTURE MODAL ================= */}
      {isVentureModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl bg-dynasty-900 border border-dynasty-gold/40 rounded-sm p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-zinc-800">
              <h3 className="font-display font-bold text-xl uppercase text-white">
                {editingVentureId ? 'Edit Venture Dossier' : 'Add New Dynasty Venture'}
              </h3>
              <button
                onClick={() => setIsVentureModalOpen(false)}
                className="text-zinc-500 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveVenture} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                    Venture Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={ventureForm.name}
                    onChange={(e) => setVentureForm({ ...ventureForm, name: e.target.value })}
                    placeholder="e.g. KORE"
                    className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                    Category *
                  </label>
                  <input
                    type="text"
                    required
                    value={ventureForm.category}
                    onChange={(e) => setVentureForm({ ...ventureForm, category: e.target.value })}
                    placeholder="Digital Services / E-Commerce / Consumer"
                    className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                    Status *
                  </label>
                  <select
                    value={ventureForm.status}
                    onChange={(e) => setVentureForm({ ...ventureForm, status: e.target.value as VentureStatus })}
                    className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                  >
                    <option value="Active">Active</option>
                    <option value="In Development">In Development</option>
                    <option value="Coming Soon">Coming Soon</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={ventureForm.tagline}
                    onChange={(e) => setVentureForm({ ...ventureForm, tagline: e.target.value })}
                    placeholder="Strategic tag..."
                    className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Short Description *
                </label>
                <textarea
                  required
                  rows={2}
                  value={ventureForm.shortDescription}
                  onChange={(e) => setVentureForm({ ...ventureForm, shortDescription: e.target.value })}
                  placeholder="Card summary description..."
                  className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Full Detailed Description
                </label>
                <textarea
                  rows={3}
                  value={ventureForm.fullDescription}
                  onChange={(e) => setVentureForm({ ...ventureForm, fullDescription: e.target.value })}
                  placeholder="Detailed brand overview..."
                  className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Confirmed Services / Offerings (one per line)
                </label>
                <textarea
                  rows={3}
                  value={ventureForm.services.join('\n')}
                  onChange={(e) => setVentureForm({ ...ventureForm, services: e.target.value.split('\n') })}
                  placeholder="Web Development&#10;Enterprise Architecture&#10;Cloud Solutions"
                  className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                    Preview Image URL or Path
                  </label>
                  <input
                    type="text"
                    value={ventureForm.previewImage || ''}
                    onChange={(e) => setVentureForm({ ...ventureForm, previewImage: e.target.value })}
                    placeholder="/assets/images/triaqoon-hq-panoramic.jpg"
                    className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                    External Website URL (Optional)
                  </label>
                  <input
                    type="text"
                    value={ventureForm.websiteUrl || ''}
                    onChange={(e) => setVentureForm({ ...ventureForm, websiteUrl: e.target.value })}
                    placeholder="https://brand.com"
                    className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsVentureModalOpen(false)}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono uppercase rounded-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-dynasty-gold text-dynasty-950 font-bold text-xs font-mono uppercase rounded-sm hover:brightness-110"
                >
                  Save Venture
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* ================= FOUNDER EDIT MODAL ================= */}
      {editingFounder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-xl bg-dynasty-900 border border-dynasty-gold/40 rounded-sm p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-zinc-800">
              <h3 className="font-display font-bold text-xl uppercase text-white">
                Edit Founder: {editingFounder.name}
              </h3>
              <button
                onClick={() => setEditingFounder(null)}
                className="text-zinc-500 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveFounder} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Founder Name
                </label>
                <input
                  type="text"
                  required
                  value={editingFounder.name}
                  onChange={(e) => setEditingFounder({ ...editingFounder, name: e.target.value })}
                  className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Executive Role (Placeholder)
                </label>
                <input
                  type="text"
                  value={editingFounder.role}
                  onChange={(e) => setEditingFounder({ ...editingFounder, role: e.target.value })}
                  className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Biography (Placeholder)
                </label>
                <textarea
                  rows={3}
                  value={editingFounder.bio}
                  onChange={(e) => setEditingFounder({ ...editingFounder, bio: e.target.value })}
                  className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Core Philosophy
                </label>
                <textarea
                  rows={2}
                  value={editingFounder.philosophy}
                  onChange={(e) => setEditingFounder({ ...editingFounder, philosophy: e.target.value })}
                  className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Individual Narrative & Long-Term Story
                </label>
                <textarea
                  rows={3}
                  value={editingFounder.story}
                  onChange={(e) => setEditingFounder({ ...editingFounder, story: e.target.value })}
                  className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Portrait Image URL
                </label>
                <input
                  type="text"
                  value={editingFounder.image}
                  onChange={(e) => setEditingFounder({ ...editingFounder, image: e.target.value })}
                  className="w-full px-3 py-2 bg-dynasty-950 border border-zinc-800 rounded-sm text-xs text-white"
                />
              </div>

              <div className="pt-4 border-t border-zinc-800 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setEditingFounder(null)}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono uppercase rounded-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-dynasty-gold text-dynasty-950 font-bold text-xs font-mono uppercase rounded-sm hover:brightness-110"
                >
                  Save Dossier
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

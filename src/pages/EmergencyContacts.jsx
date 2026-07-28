import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PhoneCall,
  UserPlus,
  Search,
  ArrowUpDown,
  Download,
  Upload,
  Edit2,
  Trash2,
  Send,
  Phone,
  CheckCircle2,
  XCircle,
  X
} from 'lucide-react';
import { useIoT } from '../context/useIoT';
import { exportToCSV } from '../utils/exportUtils';

const EmergencyContacts = () => {
  const { contacts, addContact, updateContact, deleteContact, addToast } = useIoT();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('priority');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    relationship: 'Family',
    phone: '',
    priority: 'Primary (1)',
    smsEnabled: true,
    callEnabled: true
  });

  const handleOpenAdd = () => {
    setEditingContact(null);
    setFormData({
      name: '',
      relationship: 'Family / Spouse',
      phone: '+91 ',
      priority: 'Primary (1)',
      smsEnabled: true,
      callEnabled: true
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (contact) => {
    setEditingContact(contact);
    setFormData({ ...contact });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      addToast('Please provide both Name and Phone number', 'error');
      return;
    }

    if (editingContact) {
      updateContact(editingContact.id, formData);
    } else {
      addContact(formData);
    }
    setIsModalOpen(false);
  };

  const handleExportCSV = () => {
    exportToCSV(
      'Emergency_Dispatch_Contacts',
      contacts,
      [
        { key: 'name', label: 'Full Name' },
        { key: 'relationship', label: 'Relationship' },
        { key: 'phone', label: 'Phone Number' },
        { key: 'priority', label: 'Dispatch Priority' },
        { key: 'smsEnabled', label: 'SMS Enabled' },
        { key: 'callEnabled', label: 'Call Enabled' }
      ]
    );
    addToast('Exported contacts table to CSV file', 'success');
  };

  const handleImportMock = () => {
    addToast('Imported 2 contacts from SIM800L phonebook memory', 'info');
  };

  // Filter & Sort
  const filteredContacts = contacts
    .filter(c =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone.includes(searchTerm) ||
      c.relationship.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return a.priority.localeCompare(b.priority);
    });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 glass-card border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-blue-600/20 text-blue-400 rounded-2xl border border-blue-500/40">
            <PhoneCall className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">
              EMERGENCY CONTACTS MATRIX
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Automated GSM SMS Broadcast & Voice Dialer Dispatch List
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-1.5 transition-all"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>

          <button
            onClick={handleImportMock}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-1.5 transition-all"
          >
            <Upload className="w-4 h-4" /> Import SIM
          </button>

          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-2 shadow-lg transition-all"
          >
            <UserPlus className="w-4 h-4" /> Add Contact
          </button>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="p-4 glass-card flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search contacts by name or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs text-slate-200"
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <ArrowUpDown className="w-4 h-4 text-blue-400" />
          <span>Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-200"
          >
            <option value="priority">Priority Order</option>
            <option value="name">Alphabetical (Name)</option>
          </select>
        </div>
      </div>

      {/* Contacts Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 uppercase font-mono">
                <th className="p-4">Contact Name</th>
                <th className="p-4">Relationship</th>
                <th className="p-4">Phone Number</th>
                <th className="p-4">Dispatch Priority</th>
                <th className="p-4">SMS Enabled</th>
                <th className="p-4">Call Enabled</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {filteredContacts.map((c) => (
                <tr key={c.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="p-4 font-bold text-white flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40 flex items-center justify-center font-black text-xs">
                      {c.name.charAt(0)}
                    </div>
                    {c.name}
                  </td>
                  <td className="p-4 text-slate-400">{c.relationship}</td>
                  <td className="p-4 font-mono text-blue-400 font-semibold">{c.phone}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-blue-500/15 text-blue-300 border border-blue-500/30">
                      {c.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    {c.smsEnabled ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                        <CheckCircle2 className="w-4 h-4" /> Yes
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <XCircle className="w-4 h-4" /> No
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    {c.callEnabled ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                        <CheckCircle2 className="w-4 h-4" /> Yes
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <XCircle className="w-4 h-4" /> No
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(c)}
                      className="p-1.5 text-blue-400 hover:text-white rounded-lg hover:bg-slate-800"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteContact(c.id)}
                      className="p-1.5 text-rose-400 hover:text-white rounded-lg hover:bg-slate-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* POPUP MODAL FORM */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card bg-slate-900 border-blue-500/40 p-6 max-w-md w-full rounded-2xl shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h3 className="text-sm font-extrabold uppercase text-white">
                  {editingContact ? 'Edit Emergency Contact' : 'Add New Emergency Contact'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Contact Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Rajesh Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Relationship</label>
                  <input
                    type="text"
                    placeholder="e.g. Spouse / Dispatch / Physician"
                    value={formData.relationship}
                    onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Phone Number (with Country Code)</label>
                  <input
                    type="text"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Dispatch Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  >
                    <option value="Primary (1)">Primary (1) - Instant SMS & Call</option>
                    <option value="Critical (1)">Critical (1) - Emergency Services</option>
                    <option value="Secondary (2)">Secondary (2) - SMS Notification</option>
                    <option value="Medical (1)">Medical (1) - Hospital Dispatch</option>
                  </select>
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="custom-checkbox">
                    <input
                      type="checkbox"
                      checked={formData.smsEnabled}
                      onChange={(e) => setFormData({ ...formData, smsEnabled: e.target.checked })}
                    />
                    <span className="checkbox-box" />
                    <span>Enable Emergency SMS Broadcast</span>
                  </label>
                </div>

                <div className="flex items-center gap-6">
                  <label className="custom-checkbox">
                    <input
                      type="checkbox"
                      checked={formData.callEnabled}
                      onChange={(e) => setFormData({ ...formData, callEnabled: e.target.checked })}
                    />
                    <span className="checkbox-box" />
                    <span>Enable Auto Voice Call</span>
                  </label>
                </div>

                <div className="pt-4 flex justify-end gap-2 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold"
                  >
                    Save Contact
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EmergencyContacts;

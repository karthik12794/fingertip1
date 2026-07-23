import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Lock, Trash2, CheckCircle2, ShieldCheck, Camera, Sparkles, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const UserProfileModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { user, setUser, setRole, triggerConfetti, addNotification } = useApp();
  const [activeTab, setActiveTab] = useState<'profile' | 'password' | 'delete'>('profile');

  // Form Fields
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [dob, setDob] = useState(user?.dob || '1998-05-14');
  const [age, setAge] = useState(user?.age?.toString() || '28');
  const [fatherName, setFatherName] = useState(user?.fatherName || 'Srinivas Rao');
  const [motherName, setMotherName] = useState(user?.motherName || 'Laxmi Devi');
  const [bloodGroup, setBloodGroup] = useState(user?.bloodGroup || 'O+');
  const [hobbies, setHobbies] = useState(user?.hobbies || 'Technology, Cricket, Travel');

  // Change password fields
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  // Delete account pass
  const [deletePass, setDeletePass] = useState('');

  // Save State Animation
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setErrorMsg('');

    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);

      if (user) {
        setUser({
          ...user,
          name,
          phone,
          dob,
          age: parseInt(age) || 28,
          fatherName,
          motherName,
          bloodGroup,
          hobbies,
        });
      }

      triggerConfetti();
      addNotification({
        title: 'Profile Saved Successfully 🎉',
        message: 'Your personal details have been updated.',
        type: 'system',
      });

      setTimeout(() => {
        setSaveSuccess(false);
        onClose();
      }, 1200);
    }, 1200);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass !== confirmPass) {
      setErrorMsg('New Passwords do not match');
      return;
    }
    triggerConfetti();
    addNotification({
      title: 'Password Changed Successfully 🔒',
      message: 'Your security password was updated.',
      type: 'system',
    });
    onClose();
  };

  const handleDeleteAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deletePass) return;
    setUser(null);
    addNotification({
      title: 'Account Deleted',
      message: 'Your account data has been removed.',
      type: 'system',
    });
    onClose();
    setRole('role_select');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        className="relative w-full max-w-lg bg-neutral-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(234,179,8,0.25)] text-white max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white"
        >
          ✕
        </button>

        {/* Header Tabs */}
        <div className="flex bg-neutral-950 p-1 rounded-2xl border border-neutral-800 mb-6">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl ${
              activeTab === 'profile' ? 'bg-amber-500 text-black' : 'text-neutral-400'
            }`}
          >
            Edit Profile
          </button>
          <button
            onClick={() => setActiveTab('password')}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl ${
              activeTab === 'password' ? 'bg-amber-500 text-black' : 'text-neutral-400'
            }`}
          >
            Security
          </button>
          <button
            onClick={() => setActiveTab('delete')}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl ${
              activeTab === 'delete' ? 'bg-rose-600 text-white' : 'text-neutral-400'
            }`}
          >
            Delete Account
          </button>
        </div>

        {saveSuccess ? (
          <div className="py-10 text-center space-y-3">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
            <h3 className="text-xl font-bold">Profile Saved Successfully!</h3>
            <p className="text-xs text-neutral-400">Updating settings & closing...</p>
          </div>
        ) : (
          <>
            {activeTab === 'profile' && (
              <form onSubmit={handleSaveProfile} className="space-y-3">
                {/* Avatar Preview */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-amber-400">
                    <img src={user?.photoUrl} alt={name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                      <Camera className="w-5 h-5 text-amber-400" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-white">{name}</h4>
                    <p className="text-xs text-amber-400 font-mono">Referral Code: {user?.referralCode}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-semibold text-neutral-400 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-neutral-400 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-semibold text-neutral-400 mb-1">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-neutral-400 mb-1">
                      Age
                    </label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-semibold text-neutral-400 mb-1">
                      Father's Name
                    </label>
                    <input
                      type="text"
                      value={fatherName}
                      onChange={(e) => setFatherName(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-neutral-400 mb-1">
                      Mother's Name
                    </label>
                    <input
                      type="text"
                      value={motherName}
                      onChange={(e) => setMotherName(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-semibold text-neutral-400 mb-1">
                      Blood Group
                    </label>
                    <select
                      value={bloodGroup}
                      onChange={(e) => setBloodGroup(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                    >
                      <option>A+</option>
                      <option>B+</option>
                      <option>O+</option>
                      <option>AB+</option>
                      <option>O-</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-neutral-400 mb-1">
                      Hobbies
                    </label>
                    <input
                      type="text"
                      value={hobbies}
                      onChange={(e) => setHobbies(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-2.5 bg-neutral-800 text-neutral-300 rounded-xl text-xs font-bold"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded-xl text-xs shadow-md"
                  >
                    {isSaving ? 'Saving...' : 'Save Profile'}
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'password' && (
              <form onSubmit={handleChangePassword} className="space-y-3">
                {errorMsg && <div className="text-xs text-rose-400 bg-rose-500/10 p-2 rounded-xl">{errorMsg}</div>}
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">Current Password</label>
                  <input
                    type="password"
                    required
                    value={currentPass}
                    onChange={(e) => setCurrentPass(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">New Password</label>
                  <input
                    type="password"
                    required
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <button type="submit" className="w-full py-2.5 bg-amber-500 text-black font-bold text-xs rounded-xl mt-2">
                  Change Password
                </button>
              </form>
            )}

            {activeTab === 'delete' && (
              <form onSubmit={handleDeleteAccount} className="space-y-4 text-center">
                <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
                <h4 className="text-base font-bold text-white">Delete Account Permanent Warning</h4>
                <p className="text-xs text-neutral-400">
                  This action will delete all booking history, saved favorites, and wallet credits.
                </p>
                <input
                  type="password"
                  required
                  placeholder="Enter password to confirm"
                  value={deletePass}
                  onChange={(e) => setDeletePass(e.target.value)}
                  className="w-full bg-neutral-950 border border-rose-500/50 rounded-xl p-2.5 text-xs text-white"
                />
                <button type="submit" className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl">
                  Confirm Permanent Delete
                </button>
              </form>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
};

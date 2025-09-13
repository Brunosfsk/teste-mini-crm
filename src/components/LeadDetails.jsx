import React, { useState, useEffect, useRef } from 'react';
import { X, User, Building, Mail, Globe, Star, Save, ArrowRight, AlertCircle } from 'lucide-react';

const LeadDetails = ({ lead, onClose, onUpdate, onConvert }) => {
  const [editedEmail, setEditedEmail] = useState(lead.email);
  const [editedStatus, setEditedStatus] = useState(lead.status);
  const [isEditing, setIsEditing] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    setEditedEmail(lead.email);
    setEditedStatus(lead.status);
    setErrors({});
    setSaveSuccess(false);
  }, [lead]);

  // Handle click outside to close modal
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const getStatusLabel = (status) => {
    const labels = {
      new: 'New',
      contacted: 'Contacted',
      qualified: 'Qualified',
      proposal: 'Proposal',
      converted: 'Converted'
    };
    return labels[status] || status;
  };

  const handleSave = async () => {
    const newErrors = {};
    
    // Email validation
    if (!editedEmail.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(editedEmail)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSaving(true);
    setErrors({});
    
    try {
      // Simular latência de rede e possível falha
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Simular 20% de chance de erro
      if (Math.random() < 0.2) {
        throw new Error('Falha na conexão com o servidor');
      }
      
      const updatedLead = {
        ...lead,
        email: editedEmail.trim(),
        status: editedStatus
      };
      
      onUpdate(updatedLead);
      setIsEditing(false);
      setSaveSuccess(true);
      
      // Limpar mensagem de sucesso após 3 segundos
      setTimeout(() => setSaveSuccess(false), 3000);
      
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditedEmail(lead.email);
    setEditedStatus(lead.status);
    setIsEditing(false);
    setErrors({});
    setSaveSuccess(false);
  };

  const handleConvert = () => {
    if (lead.status === 'converted') {
      return;
    }
    onConvert(lead);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      new: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'New' },
      contacted: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Contacted' },
      qualified: { bg: 'bg-green-100', text: 'text-green-800', label: 'Qualified' },
      converted: { bg: 'bg-purple-100', text: 'text-purple-800', label: 'Converted' }
    };
    
    const config = statusConfig[status] || statusConfig.new;
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity z-40" onClick={onClose}></div>
      
      {/* Slide-over panel */}
      <div className="fixed inset-0 overflow-hidden z-50">
        <div className="absolute inset-0 overflow-hidden">
          <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
            <div ref={modalRef} className="pointer-events-auto relative w-screen max-w-md transform transition ease-in-out duration-300">
              <div className="flex h-full flex-col overflow-y-scroll bg-white py-6 shadow-xl">
                {/* Header */}
                <div className="px-4 sm:px-6">
                  <div className="flex items-start justify-between">
                    <h2 className="text-lg font-medium text-gray-900">Lead Details</h2>
                    <div className="ml-3 flex h-7 items-center">
                      <button
                        type="button"
                        className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                        onClick={onClose}
                      >
                        <span className="sr-only">Close panel</span>
                        <X className="h-6 w-6" />
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="relative mt-6 flex-1 px-4 sm:px-6">
                  {/* Mensagens de feedback */}
                  {saveSuccess && (
                    <div className="mb-4 rounded-md bg-green-50 p-4">
                      <div className="flex">
                        <div className="flex-shrink-0">
                          <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-green-800">
                            Lead updated successfully!
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {errors.general && (
                    <div className="mb-4 rounded-md bg-red-50 p-4">
                      <div className="flex">
                        <div className="flex-shrink-0">
                          <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-red-800">
                            {errors.general}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Informações do Lead */}
                  <div className="space-y-6">
                    {/* Informações básicas */}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
                      
                      <dl className="space-y-4">
                        <div>
                          <dt className="text-sm font-medium text-gray-500">ID</dt>
                          <dd className="mt-1 text-sm text-gray-900">#{lead.id}</dd>
                        </div>
                        
                        <div>
                          <dt className="text-sm font-medium text-gray-500 flex items-center">
                            <User className="h-4 w-4 mr-2" />
                            Name
                          </dt>
                          <dd className="mt-1 text-sm text-gray-900 font-medium">{lead.name}</dd>
                        </div>
                        
                        <div>
                          <dt className="text-sm font-medium text-gray-500 flex items-center">
                            <Building className="h-4 w-4 mr-2" />
                            Company
                          </dt>
                          <dd className="mt-1 text-sm text-gray-900">{lead.company}</dd>
                        </div>
                        
                        <div>
                          <dt className="text-sm font-medium text-gray-500 flex items-center">
                            <Globe className="h-4 w-4 mr-2" />
                            Source
                          </dt>
                          <dd className="mt-1 text-sm text-gray-900">{lead.source}</dd>
                        </div>
                        
                        <div>
                          <dt className="text-sm font-medium text-gray-500 flex items-center">
                            <Star className="h-4 w-4 mr-2" />
                            Lead Score
                          </dt>
                          <dd className="mt-1 flex items-center space-x-3">
                            <span className={`text-lg font-bold ${getScoreColor(lead.score)}`}>
                              {lead.score}/100
                            </span>
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-24">
                              <div 
                                className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300" 
                                style={{ width: `${lead.score}%` }}
                              ></div>
                            </div>
                          </dd>
                        </div>
                      </dl>
                    </div>
                    
                    {/* Campos editáveis */}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Editable Information</h3>
                      
                      <div className="space-y-4">
                        {/* Email */}
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Email
                          </label>
                          <div className="mt-1">
                            {isEditing ? (
                              <div>
                                <div className="relative">
                                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                  <Mail className="h-5 w-5 text-gray-400" />
                                </div>
                                  <input
                                    type="email"
                                    id="email"
                                    value={editedEmail}
                                    onChange={(e) => setEditedEmail(e.target.value)}
                                    className={`block w-full pl-12 pr-4 py-3 rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 sm:text-sm transition-all duration-200 hover:shadow-md ${
                                      errors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                                    }`}
                                    placeholder="user@example.com"
                                  />
                                </div>
                                {errors.email && (
                                  <p className="mt-1 text-sm text-red-600 flex items-center">
                                    <AlertCircle className="h-4 w-4 mr-1" />
                                    {errors.email}
                                  </p>
                                )}
                              </div>
                            ) : (
                              <p className="text-sm text-gray-900 flex items-center">
                                <Mail className="h-4 w-4 mr-2 text-gray-400" />
                                {lead.email}
                              </p>
                            )}
                          </div>
                        </div>
                        
                        {/* Status */}
                        <div>
                          <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                            Status
                          </label>
                          <div className="mt-1">
                            {isEditing ? (
                              <select
                                id="status"
                                value={editedStatus}
                                onChange={(e) => setEditedStatus(e.target.value)}
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 sm:text-sm transition-all duration-200 hover:shadow-md py-3 px-4"
                              >
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="qualified">Qualified</option>
                                <option value="converted">Converted</option>
                              </select>
                            ) : (
                              <div>{getStatusBadge(lead.status)}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Botões de ação */}
                  <div className="mt-8 flex flex-col space-y-3">
                    {!isEditing ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setIsEditing(true)}
                          className="w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-105 hover:shadow-lg"
                        >
                          <User className="h-4 w-4 mr-2" />
                          Edit Lead
                        </button>
                        
                        <button
                          type="button"
                          onClick={handleConvert}
                          disabled={lead.status === 'converted'}
                          className={`w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-lg shadow-sm text-sm font-medium transition-all duration-200 ${
                            lead.status === 'converted'
                              ? 'text-gray-400 bg-gray-100 cursor-not-allowed'
                              : 'text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transform hover:scale-105 hover:shadow-lg'
                          }`}
                        >
                          {lead.status === 'converted' ? (
                            'Already Converted'
                          ) : (
                            <>
                              <ArrowRight className="h-4 w-4 mr-2" />
                              Convert to Opportunity
                            </>
                          )}
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={handleSave}
                          disabled={isSaving}
                          className="w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 hover:shadow-lg"
                        >
                          {isSaving ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save className="h-4 w-4 mr-2" />
                              Save Changes
                            </>
                          )}
                        </button>
                        
                        <button
                          type="button"
                          onClick={handleCancel}
                          disabled={isSaving}
                          className="w-full flex justify-center py-3 px-6 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-md"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LeadDetails;
import React, { useState, useEffect } from 'react';
import { Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import LeadsList from './components/LeadsList';
import LeadDetails from './components/LeadDetails';
import OpportunitiesList from './components/OpportunitiesList';
import AddLeadModal from './components/AddLeadModal';
import leadsData from './data/leads.json';

function App() {
  const [leads, setLeads] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('leads');
  const [showAddModal, setShowAddModal] = useState(false);

  // Load data from localStorage or use default data
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        // Simulate network latency
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Load leads from localStorage or use default data
        const savedLeads = localStorage.getItem('crm-leads');
        const savedOpportunities = localStorage.getItem('crm-opportunities');
        
        if (savedLeads) {
          setLeads(JSON.parse(savedLeads));
        } else {
          setLeads(leadsData);
          localStorage.setItem('crm-leads', JSON.stringify(leadsData));
        }
        
        if (savedOpportunities) {
          setOpportunities(JSON.parse(savedOpportunities));
        }
        
        setError(null);
      } catch (err) {
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (leads.length > 0) {
      localStorage.setItem('crm-leads', JSON.stringify(leads));
    }
  }, [leads]);

  useEffect(() => {
    if (opportunities.length > 0) {
      localStorage.setItem('crm-opportunities', JSON.stringify(opportunities));
    }
  }, [opportunities]);

  const handleLeadUpdate = (updatedLead) => {
    setLeads(prevLeads => {
      const newLeads = prevLeads.map(lead => 
        lead.id === updatedLead.id ? updatedLead : lead
      );
      // Save to localStorage
      localStorage.setItem('crm-leads', JSON.stringify(newLeads));
      return newLeads;
    });
    setSelectedLead(updatedLead);
  };

  const addNewLead = (leadData) => {
    const newLead = {
      id: Math.max(...leads.map(l => l.id), 0) + 1,
      ...leadData,
      status: 'new',
      score: Math.floor(Math.random() * 40) + 60 // Random score between 60-100
    };
    
    setLeads(prevLeads => {
      const newLeads = [...prevLeads, newLead];
      // Save to localStorage
      localStorage.setItem('crm-leads', JSON.stringify(newLeads));
      return newLeads;
    });
    setShowAddModal(false);
  };

  const handleConvertToOpportunity = (lead) => {
    const newOpportunity = {
      id: opportunities.length + 1,
      name: `${lead.company} - Sales Opportunity`,
      accountName: lead.company,
      stage: 'Prospecting',
      amount: Math.floor(Math.random() * 50000) + 10000, // Random amount between 10k-60k
      leadId: lead.id,
      createdAt: new Date().toISOString()
    };
    
    setOpportunities(prev => {
      const newOpportunities = [...prev, newOpportunity];
      // Save to localStorage
      localStorage.setItem('crm-opportunities', JSON.stringify(newOpportunities));
      return newOpportunities;
    });
    
    // Update lead status to converted
    const updatedLead = { ...lead, status: 'converted' };
    handleLeadUpdate(updatedLead);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto" />
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 sm:py-6">
            <div className="mb-4 sm:mb-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">CRM Dashboard</h1>
              <p className="text-sm sm:text-base text-gray-600 mt-1">Manage your leads and track opportunities</p>
            </div>
            <nav className="flex space-x-2 sm:space-x-4">
              <button
                onClick={() => setActiveTab('leads')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'leads'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Leads ({leads.length})
              </button>
              <button
                onClick={() => setActiveTab('opportunities')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'opportunities'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Opportunities ({opportunities.length})
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-4 sm:py-6 px-4 sm:px-6 lg:px-8">
        {activeTab === 'leads' && (
          <LeadsList 
            leads={leads} 
            onSelectLead={setSelectedLead}
            onAddLead={() => setShowAddModal(true)}
          />
        )}
        
        {activeTab === 'opportunities' && (
          <OpportunitiesList opportunities={opportunities} />
        )}
      </main>

      {selectedLead && (
        <LeadDetails
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onUpdate={handleLeadUpdate}
          onConvert={handleConvertToOpportunity}
        />
      )}
      
      {showAddModal && (
        <AddLeadModal
          onClose={() => setShowAddModal(false)}
          onAdd={addNewLead}
        />
      )}
    </div>
  );
}

export default App;
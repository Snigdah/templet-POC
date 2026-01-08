// Complete TemplateManagementUI component - continuing from where you left off
import React, { useState } from 'react';
import { Bell, Plus, Search, Filter, Edit, Copy, Eye, Clock, Users, CheckCircle, AlertCircle, XCircle, ChevronRight, Calendar, FileText, History, Settings, Download, BarChart, PieChart, TrendingUp, Printer, Share2, Filter as FilterIcon, MoreVertical } from 'lucide-react';

const TemplateManagementUI = () => {
  const [currentView, setCurrentView] = useState('list');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [createStep, setCreateStep] = useState(1);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [templateForm, setTemplateForm] = useState({
    name: '',
    description: '',
    department: '',
    equipment: ''
  });

  // Mock data
  const templates = [
    { id: 1, name: 'Daily QC Check', department: 'Production', equipment: 'Machine A', operators: 5, schedule: '10:00 AM, 2:00 PM', status: 'Active', version: 2, todaySubmissions: '2/3' },
    { id: 2, name: 'Safety Inspection', department: 'Maintenance', equipment: 'Lift B', operators: 3, schedule: '9:00 AM', status: 'Active', version: 1, todaySubmissions: '1/1' },
    { id: 3, name: 'Equipment Audit', department: 'Quality', equipment: 'Testing Unit C', operators: 4, schedule: '8:00 AM, 12:00 PM, 4:00 PM', status: 'Pending Approval', version: 1, todaySubmissions: '0/3' },
  ];

  const submissions = [
    { id: 1, date: '2026-01-08', timeSlot: '10:00 AM', operator: 'John Doe', submittedAt: '10:05 AM', status: 'On-time' },
    { id: 2, date: '2026-01-08', timeSlot: '2:00 PM', operator: 'Jane Smith', submittedAt: '2:25 PM', status: 'Late' },
    { id: 3, date: '2026-01-07', timeSlot: '10:00 AM', operator: 'Bob Wilson', submittedAt: '10:02 AM', status: 'On-time' },
  ];

  const auditLogs = [
    { id: 1, timestamp: '2026-01-08 10:05 AM', user: 'John Doe', type: 'Data Change', description: 'Cell [A1] changed from "50" to "55"' },
    { id: 2, timestamp: '2026-01-07 3:00 PM', user: 'Admin User', type: 'Structure', description: 'Template approved - Version 2' },
    { id: 3, timestamp: '2026-01-07 2:30 PM', user: 'Supervisor Mike', type: 'Operator', description: 'Added operator: Jane Smith' },
  ];

  const pendingSubmissions = [
    { template: 'Daily QC Check', timeSlot: '6:00 PM', dueIn: '30 min' },
    { template: 'Equipment Audit', timeSlot: '4:00 PM', dueIn: 'Overdue by 2h' },
  ];

  // Navigation Component (same as before)
  const Navigation = () => (
    <div className="bg-gray-800 text-white h-screen w-64 fixed left-0 top-0 flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-xl font-bold">Audit System</h1>
      </div>
      <nav className="flex-1 p-4">
        <button 
          onClick={() => setCurrentView('list')}
          className={`w-full text-left px-4 py-3 rounded mb-2 flex items-center gap-3 ${currentView === 'list' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
        >
          <FileText size={20} />
          Templates
        </button>
        <button 
          onClick={() => setCurrentView('submissions')}
          className={`w-full text-left px-4 py-3 rounded mb-2 flex items-center gap-3 ${currentView === 'submissions' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
        >
          <CheckCircle size={20} />
          Submissions
        </button>
        <button 
  onClick={() => setCurrentView('reports')}
  className={`w-full text-left px-4 py-3 rounded mb-2 flex items-center gap-3 ${currentView === 'reports' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
>
  <BarChart size={20} />
  Reports
</button>
        <button className="w-full text-left px-4 py-3 rounded mb-2 flex items-center gap-3 hover:bg-gray-700">
          <Settings size={20} />
          Settings
        </button>
      </nav>
      <div className="p-4 border-t border-gray-700">
        <div className="text-sm text-gray-400">Logged in as</div>
        <div className="font-medium">Supervisor Mike</div>
      </div>
    </div>
  );

  // Header Component (same as before)
  const Header = () => (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          {currentView === 'list' && 'Templates'}
          {currentView === 'details' && selectedTemplate?.name}
          {currentView === 'submissions' && 'Submissions Dashboard'}
          {currentView === 'create' && 'Create New Template'}
          {currentView === 'reports' && 'Reports & Analytics'}
          {currentView === 'data-entry' && 'Submit Data'}
        </h2>
        {currentView === 'details' && (
          <div className="text-sm text-gray-500 mt-1">
            {selectedTemplate?.department} • {selectedTemplate?.equipment} • Version {selectedTemplate?.version}
          </div>
        )}
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Bell className="text-gray-600 cursor-pointer" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
        </div>
        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
          SM
        </div>
      </div>
    </div>
  );

  // Templates List View (same as before)
  const TemplatesList = () => (
    <div className="p-6">
      <div className="mb-6 flex justify-between items-center">
        <div className="flex gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search templates..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Departments</option>
            <option>Production</option>
            <option>Maintenance</option>
            <option>Quality</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Equipment</option>
            <option>Machine A</option>
            <option>Lift B</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Status</option>
            <option>Active</option>
            <option>Pending Approval</option>
            <option>Inactive</option>
          </select>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="ml-4 bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus size={20} />
          Create Template
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Template Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Equipment</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Operators</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Schedule</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Today's Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {templates.map(template => (
              <tr key={template.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium text-gray-900">{template.name}</div>
                  <div className="text-sm text-gray-500">v{template.version}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{template.department}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{template.equipment}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="flex items-center gap-1 text-sm text-gray-700">
                    <Users size={16} />
                    {template.operators}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{template.schedule}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-medium">{template.todaySubmissions}</div>
                    {template.todaySubmissions === '1/1' || template.todaySubmissions === '2/3' ? (
                      <div className="flex gap-1">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        {template.todaySubmissions === '2/3' && (
                          <>
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                          </>
                        )}
                      </div>
                    ) : (
                      <div className="flex gap-1">
                        <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                        <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                        <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    template.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {template.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        setSelectedTemplate(template);
                        setCurrentView('details');
                        setActiveTab('overview');
                      }}
                      className="text-blue-600 hover:text-blue-900 p-1"
                      title="View Details"
                    >
                      <Eye size={18} />
                    </button>
                    <button className="text-gray-600 hover:text-gray-900 p-1" title="Edit">
                      <Edit size={18} />
                    </button>
                    <button className="text-gray-600 hover:text-gray-900 p-1" title="Duplicate">
                      <Copy size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Template Details View (same as before)
  const TemplateDetails = () => (
    <div className="p-6">
      <div className="mb-6 flex gap-3">
        <button 
          onClick={() => setCurrentView('list')}
          className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
        >
          ← Back to Templates
        </button>
      </div>

      <div className="bg-white rounded-lg shadow mb-6 p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800">{selectedTemplate?.name}</h3>
            <div className="flex gap-4 mt-2 text-sm text-gray-600">
              <span>Department: {selectedTemplate?.department}</span>
              <span>•</span>
              <span>Equipment: {selectedTemplate?.equipment}</span>
              <span>•</span>
              <span>Version: {selectedTemplate?.version}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Edit size={16} />
              Edit Structure
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Copy size={16} />
              Duplicate
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              ⋮
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Today's Submissions</div>
            <div className="text-2xl font-bold text-blue-600">{selectedTemplate?.todaySubmissions}</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Assigned Operators</div>
            <div className="text-2xl font-bold text-green-600">{selectedTemplate?.operators}</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Submission Times</div>
            <div className="text-lg font-bold text-purple-600">{selectedTemplate?.schedule}</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex">
            {['overview', 'operators', 'submissions', 'audit', 'versions'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm font-medium ${
                  activeTab === tab 
                    ? 'border-b-2 border-blue-600 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div>
              <h4 className="text-lg font-semibold mb-4">Template Structure Preview</h4>
              <div className="border border-gray-300 rounded-lg p-4 bg-gray-50 h-96 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <FileText size={48} className="mx-auto mb-2 text-gray-400" />
                  <p>Handsontable Preview</p>
                  <p className="text-sm">(Read-only view of template structure)</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'operators' && (
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-lg font-semibold">Assigned Operators</h4>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                    <Plus size={16} />
                    Add Operator
                  </button>
                </div>
                <div className="space-y-2">
                  {['John Doe (EMP001)', 'Jane Smith (EMP002)', 'Bob Wilson (EMP003)', 'Alice Brown (EMP004)', 'Charlie Davis (EMP005)'].map((op, i) => (
                    <div key={i} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                      <span className="text-sm">{op}</span>
                      <button className="text-red-600 hover:text-red-800">
                        <XCircle size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-lg font-semibold">Submission Schedule</h4>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                    <Plus size={16} />
                    Add Time Slot
                  </button>
                </div>
                <div className="space-y-2">
                  {['10:00 AM', '2:00 PM'].map((time, i) => (
                    <div key={i} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Clock size={18} className="text-gray-500" />
                        <span className="text-sm font-medium">{time}</span>
                      </div>
                      <button className="text-red-600 hover:text-red-800">
                        <XCircle size={18} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h5 className="font-medium mb-2 text-sm">Daily Timeline</h5>
                  <div className="relative h-16 bg-white rounded border border-gray-200">
                    <div className="absolute left-1/4 top-0 bottom-0 w-1 bg-blue-500"></div>
                    <div className="absolute left-1/4 -top-1 text-xs text-blue-600">10:00</div>
                    <div className="absolute left-3/4 top-0 bottom-0 w-1 bg-blue-500"></div>
                    <div className="absolute left-3/4 -top-1 text-xs text-blue-600">14:00</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'submissions' && (
            <div>
              <div className="mb-4 flex gap-4">
                <input type="date" className="px-4 py-2 border border-gray-300 rounded-lg" defaultValue="2026-01-08" />
                <select className="px-4 py-2 border border-gray-300 rounded-lg">
                  <option>All Operators</option>
                  <option>John Doe</option>
                  <option>Jane Smith</option>
                </select>
                <select className="px-4 py-2 border border-gray-300 rounded-lg">
                  <option>All Status</option>
                  <option>On-time</option>
                  <option>Late</option>
                  <option>Pending</option>
                </select>
              </div>
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time Slot</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Operator</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Submitted At</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {submissions.map(sub => (
                    <tr key={sub.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm">{sub.date}</td>
                      <td className="px-4 py-3 text-sm">{sub.timeSlot}</td>
                      <td className="px-4 py-3 text-sm">{sub.operator}</td>
                      <td className="px-4 py-3 text-sm">{sub.submittedAt}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          sub.status === 'On-time' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {sub.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'audit' && (
            <div>
              <div className="mb-4 flex gap-4">
                <input type="date" className="px-4 py-2 border border-gray-300 rounded-lg" />
                <select className="px-4 py-2 border border-gray-300 rounded-lg">
                  <option>All Change Types</option>
                  <option>Data Change</option>
                  <option>Structure</option>
                  <option>Operator</option>
                  <option>Schedule</option>
                </select>
              </div>
              <div className="space-y-3">
                {auditLogs.map(log => (
                  <div key={log.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          log.type === 'Data Change' ? 'bg-blue-100 text-blue-800' :
                          log.type === 'Structure' ? 'bg-purple-100 text-purple-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {log.type}
                        </span>
                        <span className="ml-3 text-sm text-gray-600">{log.timestamp}</span>
                      </div>
                      <span className="text-sm text-gray-600">by {log.user}</span>
                    </div>
                    <p className="text-sm text-gray-800">{log.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'versions' && (
            <div>
              <div className="space-y-3">
                {[2, 1].map(v => (
                  <div key={v} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium">Version {v}</div>
                        <div className="text-sm text-gray-600 mt-1">
                          Created on {v === 2 ? 'Jan 7, 2026' : 'Jan 1, 2026'} by {v === 2 ? 'Supervisor Mike' : 'Admin User'}
                        </div>
                        <span className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${
                          v === 2 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {v === 2 ? 'Current' : 'Previous'}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 text-sm">
                          View Structure
                        </button>
                        {v !== 2 && (
                          <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 text-sm">
                            Compare with Current
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Submissions Dashboard View (completed version)
  // const SubmissionsDashboard = () => (
  //   <div className="p-6">
  //     <div className="grid grid-cols-4 gap-4 mb-6">
  //       <div className="bg-white rounded-lg shadow p-6">
  //         <div className="flex items-center justify-between">
  //           <div>
  //             <div className="text-sm text-gray-600 mb-1">Total Submissions</div>
  //             <div className="text-3xl font-bold text-gray-800">24</div>
  //           </div>
  //           <CheckCircle size={40} className="text-blue-500" />
  //         </div>
  //       </div>
  //       <div className="bg-white rounded-lg shadow p-6">
  //         <div className="flex items-center justify-between">
  //           <div>
  //             <div className="text-sm text-gray-600 mb-1">Pending</div>
  //             <div className="text-3xl font-bold text-yellow-600">5</div>
  //           </div>
  //           <Clock size={40} className="text-yellow-500" />
  //         </div>
  //       </div>
  //       <div className="bg-white rounded-lg shadow p-6">
  //         <div className="flex items-center justify-between">
  //           <div>
  //             <div className="text-sm text-gray-600 mb-1">Late Submissions</div>
  //             <div className="text-3xl font-bold text-red-600">2</div>
  //           </div>
  //           <AlertCircle size={40} className="text-red-500" />
  //         </div>
  //       </div>
  //       <div className="bg-white rounded-lg shadow p-6">
  //         <div className="flex items-center justify-between">
  //           <div>
  //             <div className="text-sm text-gray-600 mb-1">Completion Rate</div>
  //             <div className="text-3xl font-bold text-green-600">87%</div>
  //           </div>
  //           <div className="text-green-500 text-2xl">📊</div>
  //         </div>
  //       </div>
  //     </div>

  //     <div className="bg-white rounded-lg shadow p-6 mb-6">
  //       <div className="flex justify-between items-center mb-4">
  //         <h3 className="text-lg font-semibold">Your Pending Submissions</h3>
  //         <input type="date" className="px-4 py-2 border border-gray-300 rounded-lg" defaultValue="2026-01-08" />
  //       </div>
  //       <div className="space-y-3">
  //         {pendingSubmissions.map((ps, i) => (
  //           <div key={i} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
  //             <div>
  //               <div className="font-medium">{ps.template}</div>
  //               <div className="text-sm text-gray-600 mt-1">Time Slot: {ps.timeSlot}</div>
  //             </div>
  //             <div className="flex items-center gap-4">
  //               <span className={`text-sm font-medium ${ps.dueIn.includes('Overdue') ? 'text-red-600' : 'text-yellow-600'}`}>
  //                 {ps.dueIn}
  //               </span>
  //               <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
  //                 Submit Now
  //               </button>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </div>

  //     <div className="bg-white rounded-lg shadow p-6">
  //       <div className="flex justify-between items-center mb-4">
  //         <h3 className="text-lg font-semibold">Today's Submissions by Department</h3>
  //         <div className="flex gap-2">
  //           <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">List View</button>
  //           <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Calendar View</button>
  //         </div>
  //       </div>
        
  //       <div className="space-y-4">
  //         {/* Production Department */}
  //         <div className="border border-gray-200 rounded-lg">
  //           <div className="bg-gray-50 px-4 py-3 font-medium">Production Department</div>
  //           <div className="p-4">
  //             <div className="mb-3">
  //               <div className="font-medium mb-2">Daily QC Check</div>
  //               <div className="flex gap-3">
  //                 {['10:00 AM', '2:00 PM', '6:00 PM'].map((time, i) => (
  //                   <div key={i} className="flex flex-col items-center">
  //                     <div className="text-sm text-gray-600 mb-1">{time}</div>
  //                     <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
  //                       i === 0 ? 'bg-green-100 text-green-800' : 
  //                       i === 1 ? 'bg-red-100 text-red-800' : 
  //                       'bg-yellow-100 text-yellow-800'
  //                     }`}>
  //                       {i === 0 ? '✓' : i === 1 ? '⚠️' : '⏰'}
  //                     </div>
  //                     <div className="text-xs mt-1">
  //                       {i === 0 ? 'John Doe' : i === 1 ? 'Jane Smith' : 'Pending'}
  //                     </div>
  //                   </div>
  //                 ))}
  //               </div>
  //             </div>
  //           </div>
  //         </div>

  //         {/* Quality Department */}
  //         <div className="border border-gray-200 rounded-lg">
  //           <div className="bg-gray-50 px-4 py-3 font-medium">Quality Department</div>
  //           <div className="p-4">
  //             <div className="mb-3">
  //               <div className="font-medium mb-2">Equipment Audit</div>
  //               <div className="flex gap-3">
  //                 {['8:00 AM', '12:00 PM', '4:00 PM'].map((time, i) => (
  //                   <div key={i} className="flex flex-col items-center">
  //                     <div className="text-sm text-gray-600 mb-1">{time}</div>
  //                     <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 text-gray-800">
  //                       {i === 2 ? '❌' : '⏰'}
  //                     </div>
  //                     <div className="text-xs mt-1">
  //                       {i === 2 ? 'Overdue' : 'Pending'}
  //                     </div>
  //                   </div>
  //                 ))}
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );

  // Optimized Submissions Dashboard with Advanced Time Slot Management
const SubmissionsDashboard = () => {
  const [dateFilter, setDateFilter] = useState('today');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState('mySubmissions'); // 'mySubmissions' or 'allSubmissions'
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showTimeSlotView, setShowTimeSlotView] = useState(false);
  const [expandedTemplateId, setExpandedTemplateId] = useState(null);

  // Current user info
  const currentUser = { 
    id: 1, 
    name: 'John Doe', 
    role: 'operator', 
    department: 'Production',
    avatar: 'JD'
  };

  // Mock data - Templates with detailed time slot info
  const myTemplates = [
    { 
      id: 1, 
      name: 'Daily QC Check', 
      department: 'Production', 
      equipment: 'Machine A',
      description: 'Daily quality control checks for Machine A',
      frequency: 3, // Submissions per day
      assignedDate: '2026-01-01',
      timeSlots: [
        { id: 's1-1', time: '10:00 AM', status: 'submitted', submittedAt: '10:05 AM', 
          submittedBy: 'John Doe', isLate: false, canSubmit: false, dataPoints: 15 },
        { id: 's1-2', time: '2:00 PM', status: 'late', submittedAt: '2:25 PM', 
          submittedBy: 'John Doe', isLate: true, canSubmit: true, dataPoints: 15 },
        { id: 's1-3', time: '6:00 PM', status: 'pending', submittedAt: null, 
          submittedBy: null, isLate: false, dueIn: '30 min', canSubmit: true, dataPoints: null }
      ],
      todayStatus: { submitted: 1, late: 1, pending: 1, total: 3 },
      completionRate: 66,
      color: 'blue'
    },
    { 
      id: 2, 
      name: 'Safety Inspection', 
      department: 'Maintenance', 
      equipment: 'Lift B',
      description: 'Daily safety inspection for Lift B',
      frequency: 1,
      assignedDate: '2026-01-05',
      timeSlots: [
        { id: 's2-1', time: '9:00 AM', status: 'submitted', submittedAt: '9:02 AM', 
          submittedBy: 'Bob Wilson', isLate: false, canSubmit: false, dataPoints: 8 }
      ],
      todayStatus: { submitted: 1, late: 0, pending: 0, total: 1 },
      completionRate: 100,
      color: 'green'
    },
    { 
      id: 3, 
      name: 'Production Log', 
      department: 'Production', 
      equipment: 'Machine C',
      description: 'Hourly production log with metrics',
      frequency: 10, // 10 times per day example
      assignedDate: '2026-01-03',
      timeSlots: [
        { id: 's3-1', time: '8:00 AM', status: 'submitted', submittedAt: '8:05 AM', dataPoints: 12 },
        { id: 's3-2', time: '9:00 AM', status: 'submitted', submittedAt: '9:10 AM', dataPoints: 12 },
        { id: 's3-3', time: '10:00 AM', status: 'submitted', submittedAt: '10:15 AM', dataPoints: 12 },
        { id: 's3-4', time: '11:00 AM', status: 'late', submittedAt: '11:25 AM', dataPoints: 12 },
        { id: 's3-5', time: '12:00 PM', status: 'pending', dueIn: '15 min', dataPoints: null },
        { id: 's3-6', time: '1:00 PM', status: 'pending', dueIn: '1h 15min', dataPoints: null },
        { id: 's3-7', time: '2:00 PM', status: 'pending', dueIn: '2h 15min', dataPoints: null },
        { id: 's3-8', time: '3:00 PM', status: 'pending', dueIn: '3h 15min', dataPoints: null },
        { id: 's3-9', time: '4:00 PM', status: 'pending', dueIn: '4h 15min', dataPoints: null },
        { id: 's3-10', time: '5:00 PM', status: 'pending', dueIn: '5h 15min', dataPoints: null },
      ],
      todayStatus: { submitted: 4, late: 1, pending: 5, total: 10 },
      completionRate: 40,
      color: 'purple'
    }
  ];

  // Calculate upcoming slots (next 2 hours or overdue)
  const upcomingSlots = myTemplates
    .flatMap(template => 
      template.timeSlots
        .filter(slot => (slot.status === 'pending' || slot.status === 'late') && slot.canSubmit !== false)
        .map(slot => ({ 
          ...slot, 
          templateId: template.id,
          templateName: template.name,
          department: template.department,
          equipment: template.equipment,
          urgency: slot.status === 'late' ? 1 : slot.dueIn?.includes('min') ? 2 : 3
        }))
    )
    .sort((a, b) => a.urgency - b.urgency)
    .slice(0, 5); // Show top 5 most urgent

  // Calculate stats
  const stats = {
    totalTemplates: myTemplates.length,
    totalSlotsToday: myTemplates.reduce((acc, t) => acc + t.todayStatus.total, 0),
    submittedSlots: myTemplates.reduce((acc, t) => acc + t.todayStatus.submitted, 0),
    pendingSlots: myTemplates.reduce((acc, t) => acc + t.todayStatus.pending, 0),
    lateSlots: myTemplates.reduce((acc, t) => acc + t.todayStatus.late, 0),
    overallCompletion: Math.round((myTemplates.reduce((acc, t) => acc + t.todayStatus.submitted, 0) / 
                                 myTemplates.reduce((acc, t) => acc + t.todayStatus.total, 0)) * 100)
  };

  // Handle submission click
  const handleSubmitClick = (template, timeSlot) => {
    setSelectedTemplate(template);
    setSelectedTimeSlot(timeSlot);
    setShowSubmitModal(true);
  };

  // Handle view submission details
  const handleViewSubmission = (template, timeSlot) => {
    setSelectedTemplate(template);
    setSelectedTimeSlot(timeSlot);
    setShowTimeSlotView(true);
  };

  // Toggle template expansion for high-frequency templates
  const toggleTemplateExpand = (templateId) => {
    setExpandedTemplateId(expandedTemplateId === templateId ? null : templateId);
  };

  // Submit Modal Component
  const SubmitDataModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold">Submit Data - {selectedTemplate?.name}</h3>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  {selectedTemplate?.department}
                </span>
                <span className="text-sm bg-purple-100 text-purple-800 px-2 py-1 rounded">
                  {selectedTemplate?.equipment}
                </span>
                <span className="text-sm bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  Time Slot: {selectedTimeSlot?.time}
                </span>
              </div>
            </div>
            <button 
              onClick={() => setShowSubmitModal(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <XCircle size={24} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 h-[calc(90vh-12rem)]">
          {/* Left Panel - Template & Slot Info */}
          <div className="col-span-1 border-r border-gray-200 p-6 overflow-auto">
            <div className="mb-6">
              <h4 className="font-semibold mb-2">Template Information</h4>
              <p className="text-sm text-gray-600">{selectedTemplate?.description}</p>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Frequency:</span>
                  <span className="font-medium">{selectedTemplate?.frequency} times/day</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Assigned Since:</span>
                  <span className="font-medium">{selectedTemplate?.assignedDate}</span>
                </div>
              </div>
            </div>

            {/* Today's Progress */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold">Today's Progress</h4>
                <span className="text-sm font-medium">{selectedTemplate?.todayStatus.submitted}/{selectedTemplate?.todayStatus.total}</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-green-500"
                  style={{ width: `${((selectedTemplate?.todayStatus.submitted || 0) / (selectedTemplate?.todayStatus.total || 1)) * 100}%` }}
                />
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">{selectedTemplate?.todayStatus.submitted}</div>
                  <div className="text-xs text-gray-600">Submitted</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-red-600">{selectedTemplate?.todayStatus.late}</div>
                  <div className="text-xs text-gray-600">Late</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-yellow-600">{selectedTemplate?.todayStatus.pending}</div>
                  <div className="text-xs text-gray-600">Pending</div>
                </div>
              </div>
            </div>

            {/* Selected Time Slot Details */}
            <div className={`p-4 rounded-lg ${
              selectedTimeSlot?.status === 'submitted' ? 'bg-green-50 border border-green-200' :
              selectedTimeSlot?.status === 'late' ? 'bg-red-50 border border-red-200' :
              'bg-yellow-50 border border-yellow-200'
            }`}>
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2 rounded-lg ${
                  selectedTimeSlot?.status === 'submitted' ? 'bg-green-100' :
                  selectedTimeSlot?.status === 'late' ? 'bg-red-100' :
                  'bg-yellow-100'
                }`}>
                  {selectedTimeSlot?.status === 'submitted' ? 
                    <CheckCircle size={20} className="text-green-600" /> :
                    selectedTimeSlot?.status === 'late' ?
                    <AlertCircle size={20} className="text-red-600" /> :
                    <Clock size={20} className="text-yellow-600" />
                  }
                </div>
                <div>
                  <div className="font-semibold">{selectedTimeSlot?.time}</div>
                  <div className={`text-sm ${
                    selectedTimeSlot?.status === 'submitted' ? 'text-green-700' :
                    selectedTimeSlot?.status === 'late' ? 'text-red-700' :
                    'text-yellow-700'
                  }`}>
                    {selectedTimeSlot?.status === 'submitted' && `Submitted at ${selectedTimeSlot?.submittedAt}`}
                    {selectedTimeSlot?.status === 'late' && `Late submission - Submitted at ${selectedTimeSlot?.submittedAt}`}
                    {selectedTimeSlot?.status === 'pending' && `Due in ${selectedTimeSlot?.dueIn}`}
                  </div>
                </div>
              </div>
              
              {selectedTimeSlot?.status === 'submitted' && (
                <div className="mt-3">
                  <div className="text-sm text-gray-600">Submitted by: {selectedTimeSlot?.submittedBy || 'You'}</div>
                  <div className="text-sm text-gray-600">Data points: {selectedTimeSlot?.dataPoints || 0}</div>
                </div>
              )}
            </div>

            {/* Other Time Slots Today */}
            <div className="mt-6">
              <h4 className="font-semibold mb-3">Other Slots Today</h4>
              <div className="space-y-2">
                {selectedTemplate?.timeSlots
                  .filter(slot => slot.id !== selectedTimeSlot?.id)
                  .map(slot => (
                    <div 
                      key={slot.id}
                      onClick={() => {
                        if (slot.status === 'submitted') {
                          handleViewSubmission(selectedTemplate, slot);
                        } else {
                          handleSubmitClick(selectedTemplate, slot);
                        }
                      }}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        slot.status === 'submitted' ? 'bg-green-50 hover:bg-green-100' :
                        slot.status === 'late' ? 'bg-red-50 hover:bg-red-100' :
                        'bg-yellow-50 hover:bg-yellow-100'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="font-medium">{slot.time}</div>
                        <div className={`text-xs px-2 py-1 rounded-full ${
                          slot.status === 'submitted' ? 'bg-green-100 text-green-800' :
                          slot.status === 'late' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {slot.status === 'submitted' ? 'Submitted' :
                           slot.status === 'late' ? 'Late' : 'Pending'}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Middle Panel - Data Entry */}
          <div className="col-span-2 p-6 overflow-auto">
            <div className="mb-6">
              <h4 className="font-semibold text-lg mb-2">Data Entry Form</h4>
              <p className="text-sm text-gray-600">
                {selectedTimeSlot?.status === 'submitted' 
                  ? 'Viewing submitted data (read-only)' 
                  : 'Fill in the required fields below'}
              </p>
            </div>

            <div className="border border-gray-300 rounded-lg h-[400px] mb-6">
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-300 flex justify-between items-center">
                <div>
                  <span className="font-medium">{selectedTemplate?.name}</span>
                  <span className="text-sm text-gray-600 ml-3">• Time Slot: {selectedTimeSlot?.time}</span>
                </div>
                <div className="text-sm">
                  {selectedTimeSlot?.dataPoints && (
                    <span className="text-gray-600">{selectedTimeSlot.dataPoints} data points</span>
                  )}
                </div>
              </div>
              <div className="p-4 h-[calc(400px-4rem)] overflow-auto">
                <div className="h-full border-2 border-dashed border-gray-300 rounded flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <FileText size={64} className="mx-auto mb-3 text-gray-400" />
                    <p className="text-lg font-medium">
                      {selectedTimeSlot?.status === 'submitted' 
                        ? 'Submitted Data View' 
                        : 'Data Entry Interface'}
                    </p>
                    <p className="text-sm mt-1">
                      {selectedTimeSlot?.status === 'submitted' 
                        ? 'Handsontable with submitted data (read-only)' 
                        : 'Handsontable with editable cells for data entry'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Notes
              </label>
              <textarea 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder="Add any observations, issues, or comments..."
                disabled={selectedTimeSlot?.status === 'submitted'}
              />
            </div>

            {/* Late Submission Warning */}
            {selectedTimeSlot?.status === 'late' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle size={20} className="text-red-600" />
                  <span className="font-medium text-red-800">Late Submission Notice</span>
                </div>
                <p className="text-sm text-red-700">
                  This submission is past the scheduled time. All supervisors in the {selectedTemplate?.department} department will be notified.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-between">
          <button 
            onClick={() => setShowSubmitModal(false)}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>
          <div className="flex gap-3">
            {selectedTimeSlot?.status !== 'submitted' && (
              <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100">
                Save as Draft
              </button>
            )}
            <button 
              onClick={() => {
                console.log('Submitting data for:', selectedTemplate?.name, selectedTimeSlot?.time);
                setShowSubmitModal(false);
                alert('Data submitted successfully!');
              }}
              disabled={selectedTimeSlot?.status === 'submitted'}
              className={`px-6 py-2 rounded-lg font-medium ${
                selectedTimeSlot?.status === 'submitted' 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : selectedTimeSlot?.status === 'late'
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {selectedTimeSlot?.status === 'submitted' 
                ? 'Already Submitted' 
                : selectedTimeSlot?.status === 'late'
                ? 'Submit Late Data'
                : 'Submit Data'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Time Slot View Modal (for viewing submitted data)
  const TimeSlotViewModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[80vh] overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold">Submission Details</h3>
              <div className="text-sm text-gray-600 mt-1">
                {selectedTemplate?.name} • {selectedTimeSlot?.time} • Submitted at {selectedTimeSlot?.submittedAt}
              </div>
            </div>
            <button 
              onClick={() => setShowTimeSlotView(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <XCircle size={24} />
            </button>
          </div>
        </div>
        <div className="p-6 overflow-auto max-h-[60vh]">
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="font-semibold mb-2">Submission Info</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Submitted By:</span>
                  <span className="font-medium">{selectedTimeSlot?.submittedBy || 'Unknown'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Submission Time:</span>
                  <span className="font-medium">{selectedTimeSlot?.submittedAt}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    selectedTimeSlot?.status === 'submitted' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {selectedTimeSlot?.status === 'submitted' ? 'On-time' : 'Late'}
                  </span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Template Info</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Department:</span>
                  <span className="font-medium">{selectedTemplate?.department}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Equipment:</span>
                  <span className="font-medium">{selectedTemplate?.equipment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Data Points:</span>
                  <span className="font-medium">{selectedTimeSlot?.dataPoints || 0}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border border-gray-300 rounded-lg p-4">
            <h4 className="font-semibold mb-3">Submitted Data</h4>
            <div className="h-64 border border-gray-300 rounded bg-gray-50 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <FileText size={48} className="mx-auto mb-2 text-gray-400" />
                <p>Submitted Data View</p>
                <p className="text-sm">Handsontable showing submitted values</p>
              </div>
            </div>
          </div>
          
          <div className="mt-6">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Compare with Previous Submission
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Time Slot Card Component
  const TimeSlotCard = ({ slot, template }) => (
    <div
      onClick={() => {
        if (slot.status === 'submitted') {
          handleViewSubmission(template, slot);
        } else {
          handleSubmitClick(template, slot);
        }
      }}
      className={`p-3 rounded-lg cursor-pointer transition-all hover:scale-[1.02] ${
        slot.status === 'submitted'
          ? 'bg-green-50 border border-green-200 hover:bg-green-100'
          : slot.status === 'late'
          ? 'bg-red-50 border border-red-200 hover:bg-red-100'
          : 'bg-yellow-50 border border-yellow-200 hover:bg-yellow-100'
      }`}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            slot.status === 'submitted' ? 'bg-green-100' :
            slot.status === 'late' ? 'bg-red-100' :
            'bg-yellow-100'
          }`}>
            {slot.status === 'submitted' ? (
              <CheckCircle size={20} className="text-green-600" />
            ) : slot.status === 'late' ? (
              <AlertCircle size={20} className="text-red-600" />
            ) : (
              <Clock size={20} className="text-yellow-600" />
            )}
          </div>
          <div>
            <div className="font-medium">{slot.time}</div>
            <div className="text-sm text-gray-600">
              {slot.status === 'submitted' && `Submitted at ${slot.submittedAt}`}
              {slot.status === 'late' && `Late - ${slot.submittedAt}`}
              {slot.status === 'pending' && `Due in ${slot.dueIn}`}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-xs px-2 py-1 rounded-full ${
            slot.status === 'submitted' ? 'bg-green-100 text-green-800' :
            slot.status === 'late' ? 'bg-red-100 text-red-800' :
            'bg-yellow-100 text-yellow-800'
          }`}>
            {slot.status === 'submitted' ? 'View' : 'Submit'}
          </div>
          {slot.dataPoints && (
            <div className="text-xs text-gray-500 mt-1">{slot.dataPoints} points</div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      {/* Header with Stats */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">My Submissions Dashboard</h2>
            <p className="text-gray-600 mt-1">Manage your assigned templates and submissions</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm text-gray-600">Logged in as</div>
              <div className="font-medium">{currentUser.name}</div>
            </div>
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
              {currentUser.avatar}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Assigned Templates</div>
                <div className="text-3xl font-bold text-gray-800">{stats.totalTemplates}</div>
              </div>
              <FileText size={40} className="text-blue-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Today's Slots</div>
                <div className="text-3xl font-bold text-green-600">{stats.submittedSlots}/{stats.totalSlotsToday}</div>
              </div>
              <CheckCircle size={40} className="text-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Pending</div>
                <div className="text-3xl font-bold text-yellow-600">{stats.pendingSlots}</div>
              </div>
              <Clock size={40} className="text-yellow-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Overall Completion</div>
                <div className="text-3xl font-bold text-purple-600">{stats.overallCompletion}%</div>
              </div>
              <TrendingUp size={40} className="text-purple-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Slots Section */}
      {upcomingSlots.length > 0 && (
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Upcoming & Urgent Submissions</h3>
            <div className="text-sm text-gray-600">
              {upcomingSlots.filter(s => s.status === 'late').length} overdue, {upcomingSlots.filter(s => s.status === 'pending').length} due soon
            </div>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {upcomingSlots.map((slot, index) => (
              <div 
                key={index}
                onClick={() => {
                  const template = myTemplates.find(t => t.id === slot.templateId);
                  if (slot.status === 'submitted') {
                    handleViewSubmission(template, slot);
                  } else {
                    handleSubmitClick(template, slot);
                  }
                }}
                className={`p-4 rounded-lg cursor-pointer transition-transform hover:scale-[1.02] ${
                  slot.status === 'late' 
                    ? 'bg-gradient-to-r from-red-50 to-red-100 border border-red-200' 
                    : 'bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="text-sm font-medium truncate">{slot.templateName}</div>
                  {slot.status === 'late' ? (
                    <AlertCircle size={16} className="text-red-500" />
                  ) : (
                    <Clock size={16} className="text-yellow-500" />
                  )}
                </div>
                <div className="text-xs text-gray-600 mb-2">{slot.time}</div>
                <div className={`text-xs px-2 py-1 rounded-full w-fit ${
                  slot.status === 'late' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {slot.status === 'late' ? 'OVERDUE' : 'DUE SOON'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* My Templates Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800">My Assigned Templates</h3>
          <div className="flex gap-2">
            <select 
              className="px-4 py-2 border border-gray-300 rounded-lg"
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            >
              <option value="all">All Departments</option>
              <option value="production">Production</option>
              <option value="maintenance">Maintenance</option>
              <option value="quality">Quality</option>
            </select>
            <select 
              className="px-4 py-2 border border-gray-300 rounded-lg"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="pending">With Pending</option>
              <option value="late">With Late</option>
              <option value="complete">Completed Today</option>
            </select>
          </div>
        </div>

        <div className="space-y-6">
          {myTemplates.map(template => (
            <div key={template.id} className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-${template.color}-100`}>
                        <FileText size={24} className={`text-${template.color}-600`} />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold">{template.name}</h4>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
                            {template.department}
                          </span>
                          <span className="text-sm bg-purple-100 text-purple-800 px-2 py-1 rounded">
                            {template.equipment}
                          </span>
                          <span className="text-sm bg-gray-100 text-gray-800 px-2 py-1 rounded">
                            {template.frequency}×/day
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-800">
                        {template.todayStatus.submitted}/{template.todayStatus.total}
                      </div>
                      <div className="text-sm text-gray-600">Today's slots</div>
                    </div>
                    <button
                      onClick={() => toggleTemplateExpand(template.id)}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      {expandedTemplateId === template.id ? 'Collapse' : 'Expand'}
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Today's completion</span>
                    <span className="font-medium">{template.completionRate}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-500"
                      style={{ width: `${template.completionRate}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-xs text-gray-600">{template.todayStatus.submitted} submitted</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-xs text-gray-600">{template.todayStatus.late} late</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span className="text-xs text-gray-600">{template.todayStatus.pending} pending</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Time Slots Grid */}
              <div className={`p-6 ${expandedTemplateId === template.id ? 'block' : 'hidden'}`}>
                <div className="mb-4">
                  <h5 className="font-medium text-gray-700 mb-3">Today's Time Slots</h5>
                  {template.frequency <= 5 ? (
                    <div className="grid grid-cols-5 gap-3">
                      {template.timeSlots.map((slot, index) => (
                        <TimeSlotCard key={slot.id} slot={slot} template={template} />
                      ))}
                    </div>
                  ) : (
                    // For high-frequency templates (10+ slots/day)
                    <div>
                      <div className="grid grid-cols-5 gap-3 mb-4">
                        {template.timeSlots.slice(0, 5).map((slot, index) => (
                          <TimeSlotCard key={slot.id} slot={slot} template={template} />
                        ))}
                      </div>
                      <div className={`grid grid-cols-5 gap-3 ${expandedTemplateId === template.id ? 'block' : 'hidden'}`}>
                        {template.timeSlots.slice(5).map((slot, index) => (
                          <TimeSlotCard key={slot.id} slot={slot} template={template} />
                        ))}
                      </div>
                      <div className="text-center mt-4">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                          {expandedTemplateId === template.id ? 'Show less' : `Show ${template.timeSlots.length - 5} more slots`}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => {
                      const firstPending = template.timeSlots.find(s => s.status === 'pending');
                      if (firstPending) handleSubmitClick(template, firstPending);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Submit Next Available Slot
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    View All Submissions
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Timeline */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Daily Timeline View</h3>
        <div className="relative h-32 bg-gray-50 rounded-lg border border-gray-200 p-4">
          {[8, 10, 12, 14, 16, 18, 20].map(hour => (
            <div key={hour} className="absolute" style={{ left: `${(hour-8)/12*100}%` }}>
              <div className="w-0.5 h-full bg-gray-300"></div>
              <div className="text-xs text-gray-500 -top-6 absolute">{hour}:00</div>
            </div>
          ))}
          
          {/* Current time indicator */}
          <div className="absolute left-1/3 top-0 bottom-0 w-0.5 bg-blue-500">
            <div className="text-xs text-blue-600 -top-6 absolute">Now (10:30)</div>
          </div>
          
          {/* Slot markers */}
          {myTemplates.flatMap((template, tIndex) =>
            template.timeSlots.map((slot, sIndex) => (
              <div 
                key={`${tIndex}-${sIndex}`}
                className="absolute w-6 h-6 rounded-full flex items-center justify-center text-white text-xs cursor-pointer transform -translate-x-1/2"
                style={{ 
                  left: `${(parseInt(slot.time.split(':')[0]) + (slot.time.includes('PM') && parseInt(slot.time.split(':')[0]) !== 12 ? 12 : 0) - 8)/12*100}%`,
                  top: '50%',
                  backgroundColor: slot.status === 'submitted' ? '#10b981' : 
                                 slot.status === 'late' ? '#ef4444' : '#f59e0b'
                }}
                title={`${template.name} - ${slot.time} - ${slot.status}`}
              />
            ))
          )}
        </div>
      </div>

      {/* Modals */}
      {showSubmitModal && <SubmitDataModal />}
      {showTimeSlotView && <TimeSlotViewModal />}
    </div>
  );
};

  // Create Template Wizard Modal
  const CreateTemplateModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">Create New Template</h3>
            <button 
              onClick={() => setShowCreateModal(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <XCircle size={24} />
            </button>
          </div>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-between mt-4 mb-6">
            {[1, 2, 3].map(step => (
              <div key={step} className="flex items-center flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  createStep >= step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                <div className={`text-sm ml-2 ${
                  createStep >= step ? 'text-blue-600 font-medium' : 'text-gray-500'
                }`}>
                  {step === 1 ? 'Basic Info' : step === 2 ? 'Structure' : 'Schedule'}
                </div>
                {step < 3 && (
                  <div className={`flex-1 h-1 mx-4 ${
                    createStep > step ? 'bg-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="p-6">
          {createStep === 1 && (
            <div>
              <h4 className="text-lg font-semibold mb-4">Basic Information</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Template Name *</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Daily QC Check"
                    value={templateForm.name}
                    onChange={(e) => setTemplateForm({...templateForm, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe what this template is for..."
                    rows={3}
                    value={templateForm.description}
                    onChange={(e) => setTemplateForm({...templateForm, description: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
                    <select 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={templateForm.department}
                      onChange={(e) => setTemplateForm({...templateForm, department: e.target.value})}
                    >
                      <option value="">Select Department</option>
                      <option value="Production">Production</option>
                      <option value="Maintenance">Maintenance</option>
                      <option value="Quality">Quality</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Equipment *</label>
                    <select 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={templateForm.equipment}
                      onChange={(e) => setTemplateForm({...templateForm, equipment: e.target.value})}
                    >
                      <option value="">Select Equipment</option>
                      <option value="Machine A">Machine A</option>
                      <option value="Lift B">Lift B</option>
                      <option value="Testing Unit C">Testing Unit C</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {createStep === 2 && (
            <div>
              <h4 className="text-lg font-semibold mb-4">Build Template Structure</h4>
              <div className="border border-gray-300 rounded-lg p-4 bg-gray-50 h-96 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <FileText size={48} className="mx-auto mb-2 text-gray-400" />
                  <p>Handsontable Editor Interface</p>
                  <p className="text-sm">(Design your form structure here)</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  Add Row
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  Add Column
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  Merge Cells
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  Set Validation Rules
                </button>
              </div>
            </div>
          )}

          {createStep === 3 && (
            <div>
              <h4 className="text-lg font-semibold mb-4">Configure Schedule</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Submissions per day *</label>
                  <input 
                    type="number" 
                    min="1"
                    max="10"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 3"
                    defaultValue="2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Submission Times</label>
                  <div className="space-y-2">
                    {['10:00', '14:00'].map((time, i) => (
                      <div key={i} className="flex gap-2">
                        <input 
                          type="time" 
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                          defaultValue={time}
                        />
                        <button className="px-3 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50">
                          <XCircle size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                  <button className="mt-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                    <Plus size={16} />
                    Add Time Slot
                  </button>
                </div>
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h5 className="font-medium mb-2 text-sm">Daily Timeline Preview</h5>
                  <div className="relative h-16 bg-white rounded border border-gray-200">
                    <div className="absolute left-1/4 top-0 bottom-0 w-1 bg-blue-500"></div>
                    <div className="absolute left-1/4 -top-1 text-xs text-blue-600">10:00</div>
                    <div className="absolute left-3/4 top-0 bottom-0 w-1 bg-blue-500"></div>
                    <div className="absolute left-3/4 -top-1 text-xs text-blue-600">14:00</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-200 flex justify-between">
          <button 
            onClick={() => {
              if (createStep > 1) {
                setCreateStep(createStep - 1);
              } else {
                setShowCreateModal(false);
              }
            }}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            {createStep === 1 ? 'Cancel' : 'Back'}
          </button>
          <button 
            onClick={() => {
              if (createStep < 3) {
                setCreateStep(createStep + 1);
              } else {
                // Submit logic here
                setShowCreateModal(false);
                setCreateStep(1);
                setTemplateForm({ name: '', description: '', department: '', equipment: '' });
                // Show success message
                alert('Template created and sent for admin approval!');
              }
            }}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            {createStep === 3 ? 'Submit for Approval' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );

  // Data Entry Interface (For Operators)
  const DataEntryInterface = () => (
    <div className="p-6">
      <div className="mb-6">
        <button 
          onClick={() => setCurrentView('submissions')}
          className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
        >
          ← Back to Submissions
        </button>
      </div>

      <div className="bg-white rounded-lg shadow mb-6 p-6">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-800">Daily QC Check</h3>
          <div className="flex gap-4 mt-2 text-sm text-gray-600">
            <span>Department: Production</span>
            <span>•</span>
            <span>Equipment: Machine A</span>
            <span>•</span>
            <span>Time Slot: 6:00 PM</span>
          </div>
        </div>

        <div className="border border-gray-300 rounded-lg p-4 bg-gray-50 h-96 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <FileText size={48} className="mx-auto mb-2 text-gray-400" />
            <p>Handsontable Data Entry Interface</p>
            <p className="text-sm">(Editable cells for operator input)</p>
          </div>
        </div>

        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <AlertCircle size={18} className="text-yellow-600" />
            <span className="text-sm font-medium text-yellow-800">Submission Time Check</span>
          </div>
          <p className="text-sm text-yellow-700">
            Current time: 6:25 PM • This submission will be marked as <span className="font-medium">Late</span>
          </p>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            Save as Draft
          </button>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Submit Data
          </button>
        </div>
      </div>
    </div>
  );

  // Reports Dashboard View
const ReportsDashboard = () => {
  const [dateRange, setDateRange] = useState('last7days');
  const [reportType, setReportType] = useState('compliance');

  const reportData = {
    compliance: [
      { department: 'Production', total: 150, completed: 142, complianceRate: 94.7 },
      { department: 'Maintenance', total: 85, completed: 82, complianceRate: 96.5 },
      { department: 'Quality', total: 120, completed: 110, complianceRate: 91.7 },
      { department: 'Operations', total: 65, completed: 60, complianceRate: 92.3 },
    ],
    timeliness: [
      { template: 'Daily QC Check', total: 45, onTime: 40, late: 5, onTimeRate: 88.9 },
      { template: 'Safety Inspection', total: 30, onTime: 29, late: 1, onTimeRate: 96.7 },
      { template: 'Equipment Audit', total: 60, onTime: 52, late: 8, onTimeRate: 86.7 },
      { template: 'Machine Calibration', total: 25, onTime: 23, late: 2, onTimeRate: 92.0 },
    ],
    operators: [
      { name: 'John Doe', department: 'Production', submissions: 42, onTime: 40, compliance: 95.2 },
      { name: 'Jane Smith', department: 'Maintenance', submissions: 38, onTime: 37, compliance: 97.4 },
      { name: 'Bob Wilson', department: 'Quality', submissions: 35, onTime: 32, compliance: 91.4 },
      { name: 'Alice Brown', department: 'Production', submissions: 28, onTime: 26, compliance: 92.9 },
      { name: 'Charlie Davis', department: 'Operations', submissions: 25, onTime: 24, compliance: 96.0 },
    ]
  };

  const chartData = {
    dailySubmissions: [45, 52, 38, 24, 33, 52, 35],
    complianceTrend: [88, 90, 92, 91, 93, 95, 94],
    departments: [
      { name: 'Production', value: 45 },
      { name: 'Maintenance', value: 25 },
      { name: 'Quality', value: 20 },
      { name: 'Operations', value: 10 }
    ]
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-gray-800">Reports & Analytics</h3>
          <p className="text-gray-600 mt-1">Monitor compliance, performance, and trends</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Printer size={18} />
            Print
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
            <select 
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              <option value="compliance">Compliance Report</option>
              <option value="timeliness">Timeliness Report</option>
              <option value="operators">Operator Performance</option>
              <option value="department">Department Analysis</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
            <select 
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            >
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="last7days">Last 7 Days</option>
              <option value="last30days">Last 30 Days</option>
              <option value="thismonth">This Month</option>
              <option value="lastmonth">Last Month</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option value="">All Departments</option>
              <option value="production">Production</option>
              <option value="maintenance">Maintenance</option>
              <option value="quality">Quality</option>
              <option value="operations">Operations</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <FilterIcon size={18} />
              Apply Filters
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">Total Submissions</div>
              <div className="text-3xl font-bold text-gray-800">420</div>
              <div className="text-sm text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp size={14} />
                +12% from last period
              </div>
            </div>
            <BarChart size={40} className="text-blue-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">Overall Compliance</div>
              <div className="text-3xl font-bold text-green-600">94.2%</div>
              <div className="text-sm text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp size={14} />
                +3.2% improvement
              </div>
            </div>
            <CheckCircle size={40} className="text-green-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">On-time Rate</div>
              <div className="text-3xl font-bold text-blue-600">91.8%</div>
              <div className="text-sm text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp size={14} />
                +2.1% improvement
              </div>
            </div>
            <Clock size={40} className="text-blue-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">Avg. Completion</div>
              <div className="text-3xl font-bold text-purple-600">92.4%</div>
              <div className="text-sm text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp size={14} />
                +4.5% improvement
              </div>
            </div>
            <PieChart size={40} className="text-purple-500" />
          </div>
        </div>
      </div>

      {/* Charts and Data Section */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Compliance Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-lg font-semibold">Compliance Trend</h4>
            <button className="text-gray-500 hover:text-gray-700">
              <MoreVertical size={20} />
            </button>
          </div>
          <div className="h-64 flex items-center justify-center border border-gray-200 rounded-lg p-4">
            <div className="text-center text-gray-500">
              <BarChart size={48} className="mx-auto mb-2 text-gray-400" />
              <p>Compliance Trend Chart</p>
              <p className="text-sm">(Line chart showing compliance rate over time)</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-2">
            {chartData.complianceTrend.map((rate, i) => (
              <div key={i} className="text-center">
                <div className="text-xs text-gray-600 mb-1">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</div>
                <div className={`text-sm font-medium ${rate >= 90 ? 'text-green-600' : 'text-yellow-600'}`}>
                  {rate}%
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Department Distribution */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-lg font-semibold">Department Distribution</h4>
            <button className="text-gray-500 hover:text-gray-700">
              <MoreVertical size={20} />
            </button>
          </div>
          <div className="h-64 flex items-center justify-center border border-gray-200 rounded-lg p-4">
            <div className="text-center text-gray-500">
              <PieChart size={48} className="mx-auto mb-2 text-gray-400" />
              <p>Department Distribution Chart</p>
              <p className="text-sm">(Pie chart showing submissions by department)</p>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {chartData.departments.map((dept, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${
                    i === 0 ? 'bg-blue-500' : 
                    i === 1 ? 'bg-green-500' : 
                    i === 2 ? 'bg-yellow-500' : 'bg-purple-500'
                  }`} />
                  <span className="text-sm">{dept.name}</span>
                </div>
                <span className="text-sm font-medium">{dept.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Table based on Report Type */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h4 className="text-lg font-semibold">
              {reportType === 'compliance' && 'Compliance by Department'}
              {reportType === 'timeliness' && 'Timeliness by Template'}
              {reportType === 'operators' && 'Operator Performance'}
              {reportType === 'department' && 'Department Analysis'}
            </h4>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Share2 size={18} />
              Share Report
            </button>
          </div>
        </div>

        <div className="p-6">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {reportType === 'compliance' && (
                  <>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Submissions</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Completed</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Compliance Rate</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trend</th>
                  </>
                )}
                {reportType === 'timeliness' && (
                  <>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Template</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">On-time</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Late</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">On-time Rate</th>
                  </>
                )}
                {reportType === 'operators' && (
                  <>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Operator</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Submissions</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">On-time</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Compliance</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reportType === 'compliance' && reportData.compliance.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{row.department}</td>
                  <td className="px-4 py-3">{row.total}</td>
                  <td className="px-4 py-3">{row.completed}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${row.complianceRate >= 95 ? 'text-green-600' : row.complianceRate >= 90 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {row.complianceRate}%
                      </span>
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${row.complianceRate >= 95 ? 'bg-green-500' : row.complianceRate >= 90 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${row.complianceRate}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {i === 0 || i === 1 ? (
                      <span className="text-green-600 flex items-center gap-1">
                        <TrendingUp size={14} />
                        Improving
                      </span>
                    ) : (
                      <span className="text-yellow-600 flex items-center gap-1">
                        → Stable
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {reportType === 'timeliness' && reportData.timeliness.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{row.template}</td>
                  <td className="px-4 py-3">{row.total}</td>
                  <td className="px-4 py-3">
                    <span className="text-green-600 font-medium">{row.onTime}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-red-600 font-medium">{row.late}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${row.onTimeRate >= 95 ? 'text-green-600' : row.onTimeRate >= 90 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {row.onTimeRate}%
                      </span>
                      <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${row.onTimeRate >= 95 ? 'bg-green-500' : row.onTimeRate >= 90 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${row.onTimeRate}%` }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
              {reportType === 'operators' && reportData.operators.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{row.name}</td>
                  <td className="px-4 py-3">{row.department}</td>
                  <td className="px-4 py-3">{row.submissions}</td>
                  <td className="px-4 py-3">{row.onTime}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${row.compliance >= 95 ? 'text-green-600' : row.compliance >= 90 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {row.compliance}%
                      </span>
                      <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${row.compliance >= 95 ? 'bg-green-500' : row.compliance >= 90 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${row.compliance}%` }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            Showing {reportType === 'compliance' ? 4 : reportType === 'timeliness' ? 4 : 5} records
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 text-sm">
              Previous
            </button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm">
              1
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 text-sm">
              2
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 text-sm">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Navigation />
      <div className="flex-1 ml-64">
        <Header />
        
        {currentView === 'list' && <TemplatesList />}
        {currentView === 'details' && <TemplateDetails />}
        {currentView === 'submissions' && <SubmissionsDashboard />}
        {currentView === 'reports' && <ReportsDashboard />}
        {currentView === 'data-entry' && <DataEntryInterface />}
        
        {showCreateModal && <CreateTemplateModal />}
      </div>
    </div>
  );
};

export default TemplateManagementUI;
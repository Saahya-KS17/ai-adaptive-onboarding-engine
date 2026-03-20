const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'skills', label: 'Skill Analysis' },
  { id: 'path', label: 'Learning Path' },
];

export default function Tabs({ activeTab, onTabChange }) {
  return (
    <div className="flex justify-center">
      <nav className="tab-bar" role="tablist" id="dashboard-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id} role="tab"
            id={`tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

import Header from './components/Header/Header';
import Dashboard from './components/Dashboard/Dashboard';
import ProjectList from './components/ProjectList/ProjectList';

const currentUser: any = {
  name: 'Gray Lawson',
  role: 'admin',
  username: '@g.law',
  email: 'gray.lawson@teampulse.io',
  initials: 'GL',
  stats: {
    projects: 12,
    tasksCompleted: 148,
    hoursLogged: 1240
  }
};

const dashboardData: any = {
  title: 'Team Overview',
  metrics: [
    { icon: '📊', label: 'Active Projects', value: 8, change: 12 },
    { icon: '⏱️', label: 'Hours This Week', value: 312, change: -3 },
    { icon: '🎯', label: 'On-Time Delivery', value: '94%', change: 5 }
  ]
};

const projects: any = [
  {
    id: 1,
    name: 'Brand Redesign',
    client: 'Acme Corp',
    status: 'active',
    deadline: '2026-06-15'
  },
  {
    id: 2,
    name: 'Mobile App MVP',
    client: 'StartupXYZ',
    status: 'active',
    deadline: '2026-07-01'
  },
  {
    id: 3,
    name: 'E-Commerce Platform',
    client: 'RetailCo',
    status: 'on-hold',
    deadline: '2026-08-20'
  },
  {
    id: 4,
    name: 'Marketing Dashboard',
    client: 'MediaGroup',
    status: 'at-risk',
    deadline: '2026-05-30'
  },
  {
    id: 5,
    name: 'API Integration',
    client: 'TechPartners',
    status: 'completed',
    deadline: '2026-04-10'
  }
];

function App() {
  const handleProjectClick = (project: any) => {
    console.log('Project clicked:', project);
  };

  return (
    <div className="app">
      <Header user={currentUser} />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <Dashboard data={dashboardData} loading={false} error={null} />
          <ProjectList
            projects={projects}
            onProjectClick={handleProjectClick}
          />
        </div>
      </main>
    </div>
  );
}

export default App;

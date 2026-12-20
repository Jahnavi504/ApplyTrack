
import { useEffect, useState } from 'react';
import {
  LayoutDashboard, Search, Briefcase, CalendarDays,
  BookOpen, MessageSquare, Target, Bell, ChevronDown,
  ArrowUpRight, Menu, X, GraduationCap, Bot,
  Bookmark, TrendingUp, MapPin, BarChart3,
  User, Settings, LogOut
} from 'lucide-react';

import {
  getApplications,
  saveApplication,
  updateApplication,
  deleteApplication
} from './api';

import './App.css';

// Sample opportunity data. Verify actual openings on official career websites.
const opportunities = [
  { id: 1, company: 'TCS', role: 'Graduate Trainee', type: 'Fresher', location: 'Pan India', package: '3.5–7 LPA', skills: 'Java, SQL, Python', initials: 'T' },
  { id: 2, company: 'Infosys', role: 'Systems Engineer', type: 'Fresher', location: 'Bengaluru', package: '3.6–9 LPA', skills: 'Java, Python, DBMS', initials: 'I' },
  { id: 3, company: 'Wipro', role: 'Project Engineer', type: 'Fresher', location: 'Pan India', package: '3.5–6.5 LPA', skills: 'Java, SQL, Aptitude', initials: 'W' },
  { id: 4, company: 'Accenture', role: 'Associate Software Engineer', type: 'Fresher', location: 'Bengaluru', package: '4.5–6.5 LPA', skills: 'Python, Java, SQL', initials: 'A' },
  { id: 5, company: 'Cognizant', role: 'GenC Developer', type: 'Fresher', location: 'Pan India', package: '4–6.75 LPA', skills: 'Java, SQL, C++', initials: 'C' },
  { id: 6, company: 'Capgemini', role: 'Analyst', type: 'Fresher', location: 'Hyderabad', package: '4–7.5 LPA', skills: 'Java, Python, SQL', initials: 'C' },
  { id: 7, company: 'IBM', role: 'Associate Developer', type: 'Fresher', location: 'Bengaluru', package: 'As per role', skills: 'Python, Cloud, SQL', initials: 'IBM' },
  { id: 8, company: 'Deloitte', role: 'Analyst', type: 'Fresher', location: 'Hyderabad', package: 'As per role', skills: 'Problem Solving, SQL', initials: 'D' },
  { id: 9, company: 'HCLTech', role: 'Graduate Engineer Trainee', type: 'Fresher', location: 'Chennai', package: 'As per role', skills: 'Java, C, SQL', initials: 'H' },
  { id: 10, company: 'Tech Mahindra', role: 'Associate Software Engineer', type: 'Fresher', location: 'Hyderabad', package: 'As per role', skills: 'Java, Python, SQL', initials: 'TM' },
  { id: 11, company: 'Amazon', role: 'Software Development Engineer', type: 'Fresher', location: 'Bengaluru', package: 'As per role', skills: 'DSA, Java, Python', initials: 'A' },
  { id: 12, company: 'Microsoft', role: 'Software Engineer', type: 'Fresher', location: 'Hyderabad', package: 'As per role', skills: 'DSA, C++, Python', initials: 'M' }
];

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Discover Opportunities', icon: Search },
  { name: 'My Applications', icon: Briefcase },
  { name: 'Recruitment Timeline', icon: CalendarDays },
  { name: 'Preparation Centre', icon: BookOpen },
  { name: 'Interview Preparation', icon: MessageSquare },
  { name: 'Career Planner', icon: Target }
];

function App() {
  const [page, setPage] = useState('Dashboard');
  const [applications, setApplications] = useState([]);
  const [loadingApplications, setLoadingApplications] = useState(true);
  const [search, setSearch] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const [botOpen, setBotOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  // Load application records from MongoDB
  useEffect(() => {
    const loadApplications = async () => {
      try {
        const data = await getApplications();
        setApplications(data);
      } catch (error) {
        console.error('Could not load applications:', error);
      } finally {
        setLoadingApplications(false);
      }
    };

    loadApplications();
  }, []);

  // Find saved and applied opportunities
  const saved = applications
    .filter(app => app.saved)
    .map(app => opportunities.find(job =>
      job.company === app.company && job.role === app.role
    )?.id)
    .filter(Boolean);

  const applied = applications
    .filter(app => app.status !== 'Not Applied')
    .map(app => opportunities.find(job =>
      job.company === app.company && job.role === app.role
    )?.id)
    .filter(Boolean);

  const myJobs = opportunities.filter(job => saved.includes(job.id));

  const filteredJobs = opportunities.filter(job =>
    `${job.company} ${job.role} ${job.skills}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Save or unsave an opportunity
  const saveJob = async (id) => {
    const job = opportunities.find(item => item.id === id);
    if (!job) return;

    const existing = applications.find(app =>
      app.company === job.company && app.role === job.role
    );

    try {
      if (existing) {
        const updated = await updateApplication(existing._id, {
          saved: !existing.saved
        });

        setApplications(current =>
          current.map(app =>
            app._id === updated._id ? updated : app
          )
        );
      } else {
        const created = await saveApplication({
          company: job.company,
          role: job.role,
          location: job.location,
          package: job.package,
          skills: job.skills,
          saved: true,
          status: 'Not Applied'
        });

        setApplications(current => [...current, created]);
      }
    } catch (error) {
      console.error('Could not save opportunity:', error);
      alert('Unable to save opportunity. Please check your connection.');
    }
  };

  // Update application status
  const markApplied = async (id) => {
    const job = opportunities.find(item => item.id === id);
    if (!job) return;

    const existing = applications.find(app =>
      app.company === job.company && app.role === job.role
    );

    try {
      if (existing) {
        const updated = await updateApplication(existing._id, {
          status: existing.status === 'Applied' ? 'Not Applied' : 'Applied',
          saved: true
        });

        setApplications(current =>
          current.map(app =>
            app._id === updated._id ? updated : app
          )
        );
      } else {
        const created = await saveApplication({
          company: job.company,
          role: job.role,
          location: job.location,
          package: job.package,
          skills: job.skills,
          saved: true,
          status: 'Applied'
        });

        setApplications(current => [...current, created]);
      }
    } catch (error) {
      console.error('Could not update application:', error);
      alert('Unable to update application. Please check your connection.');
    }
  };

  const stats = [
    { label: 'Saved Opportunities', value: saved.length, icon: Bookmark },
    { label: 'Applications Submitted', value: applied.length, icon: Briefcase },
    { label: 'Available Opportunities', value: opportunities.length, icon: TrendingUp }
  ];

  // Opportunity card
  function JobCard({ job }) {
    const isSaved = saved.includes(job.id);
    const isApplied = applied.includes(job.id);

    return (
      <article className="job-card">
        <div className="job-top">
          <div className="company-logo">{job.initials}</div>

          <button
            className={`save-icon ${isSaved ? 'saved' : ''}`}
            onClick={() => saveJob(job.id)}
            title={isSaved ? 'Remove saved opportunity' : 'Save opportunity'}
          >
            <Bookmark
              size={19}
              fill={isSaved ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        <h3>{job.role}</h3>
        <p className="company-name">{job.company}</p>

        <div className="job-details">
          <span><MapPin size={14} /> {job.location}</span>
          <span><Briefcase size={14} /> {job.type}</span>
        </div>

        <p className="job-skills">
          <strong>Skills:</strong> {job.skills}
        </p>

        <div className="job-footer">
          <div>
            <strong>{job.package}</strong>
            <small>Package / CTC</small>
          </div>

          <span className={`status ${isApplied ? 'status-applied' : 'status-not'}`}>
            {isApplied ? 'Applied' : 'Not Applied'}
          </span>
        </div>

        <button
          className="apply-button"
          onClick={() => markApplied(job.id)}
        >
          {isApplied ? 'Undo Applied' : 'Mark as Applied'}
          <ArrowUpRight size={16} />
        </button>

        <small className="demo-note">
          Sample listing · Verify openings on the official careers website.
        </small>
      </article>
    );
  }

  // Dashboard page
  function Dashboard() {
    return (
      <>
        <div className="welcome-section">
          <div>
            <p className="eyebrow">YOUR CAREER JOURNEY STARTS HERE</p>
            <h1>Welcome back! 👋</h1>
            <p>
              Stay organised, discover opportunities and take your next career step.
            </p>
          </div>

          <div className="welcome-icon">
            <GraduationCap size={42} />
          </div>
        </div>

        <div className="stats-grid">
          {stats.map(stat => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={stat.label}>
                <div className="stat-icon"><Icon size={21} /></div>
                <p>{stat.label}</p>
                <h2>{stat.value}</h2>
              </div>
            );
          })}
        </div>

        <div className="section-heading">
          <div>
            <h2>Explore opportunities</h2>
            <p>Start discovering roles that match your goals.</p>
          </div>

          <button
            className="text-button"
            onClick={() => setPage('Discover Opportunities')}
          >
            View all <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="jobs-grid">
          {opportunities.slice(0, 3).map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <div className="section-heading timeline-heading">
          <div>
            <h2>Upcoming recruitment journey</h2>
            <p>Keep track of your next steps.</p>
          </div>
        </div>

        <div className="timeline-card">
          <div className="timeline-icon">
            <CalendarDays size={22} />
          </div>
          <div>
            <strong>Stay interview-ready</strong>
            <p>Add your application and assessment dates as you progress.</p>
          </div>
        </div>
      </>
    );
  }

  // Career analytics page
  function Analytics() {
    return (
      <>
        <div className="page-heading">
          <h1>Career Analytics</h1>
          <p>A quick overview of your placement preparation activity.</p>
        </div>

        <div className="stats-grid">
          {stats.map(stat => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={stat.label}>
                <div className="stat-icon"><Icon size={21} /></div>
                <p>{stat.label}</p>
                <h2>{stat.value}</h2>
              </div>
            );
          })}
        </div>

        <div className="timeline-card analytics-card">
          <BarChart3 size={28} />
          <div>
            <strong>Your application progress</strong>
            <p>
              {applied.length} applications marked as submitted out of {saved.length} saved opportunities.
            </p>
          </div>
        </div>
      </>
    );
  }

  // Placeholder pages
  function SimplePage({ title, description }) {
    return (
      <div className="empty-page">
        <div className="empty-icon"><BookOpen size={32} /></div>
        <h1>{title}</h1>
        <p>{description}</p>

        <button
          className="primary-button"
          onClick={() => setPage('Discover Opportunities')}
        >
          Explore opportunities
        </button>
      </div>
    );
  }

  return (
    <div className="app-shell">

      {mobileMenu && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={25} />
          </div>

          <div>
            <strong>ApplyTrack</strong>
            <small>YOUR CAREER COMPANION</small>
          </div>

          <button
            className="mobile-close"
            onClick={() => setMobileMenu(false)}
          >
            <X />
          </button>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav>
          {navigation.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${page === item.name ? 'active' : ''}`}
                onClick={() => {
                  setPage(item.name);
                  setMobileMenu(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <Target size={20} />
            <strong>Keep moving forward</strong>
            <p>Every application is a step towards your goal.</p>
          </div>

          <small>ApplyTrack · Student Edition</small>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenu(true)}
          >
            <Menu />
          </button>

          <div className="topbar-title">
            Career Workspace <span>/ {page}</span>
          </div>

          <div className="topbar-actions">
            <button className="icon-button" title="Notifications">
              <Bell size={19} />
            </button>

            <div className="profile-wrap">
              <button
                className="profile-button"
                onClick={() => setProfileOpen(!profileOpen)}
              >
                <div className="avatar">JS</div>

                <div className="profile-name">
                  <strong>Student</strong>
                  <small>Candidate</small>
                </div>

                <ChevronDown size={16} />
              </button>

              {profileOpen && (
                <div className="profile-menu">
                  <button onClick={() => {
                    setPage('My Profile');
                    setProfileOpen(false);
                  }}>
                    <User size={16} /> My Profile
                  </button>

                  <button onClick={() => {
                    setPage('Settings');
                    setProfileOpen(false);
                  }}>
                    <Settings size={16} /> Settings
                  </button>

                  <button onClick={() => {
                    setPage('Career Analytics');
                    setProfileOpen(false);
                  }}>
                    <BarChart3 size={16} /> Career Analytics
                  </button>

                  <button onClick={() => {
                    setPage('Dashboard');
                    setProfileOpen(false);
                  }}>
                    <LogOut size={16} /> Back to Dashboard
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <section className="content-area">

          {page === 'Dashboard' && <Dashboard />}

          {page === 'Discover Opportunities' && (
            <>
              <div className="page-heading">
                <h1>Discover Opportunities</h1>
                <p>Explore sample fresher roles and keep your search organised.</p>
              </div>

              <div className="search-box">
                <Search size={19} />
                <input
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                  placeholder="Search companies, roles or skills..."
                />
              </div>

              <div className="results-line">
                {filteredJobs.length} opportunities listed
              </div>

              <div className="jobs-grid">
                {filteredJobs.map(job => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            </>
          )}

          {page === 'My Applications' && (
            <>
              <div className="page-heading">
                <h1>My Applications</h1>
                <p>Manage your saved opportunities and update your application status.</p>
              </div>

              {loadingApplications ? (
                <div className="empty-page">
                  <p>Loading your applications...</p>
                </div>
              ) : myJobs.length ? (
                <div className="jobs-grid">
                  {myJobs.map(job => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              ) : (
                <div className="empty-page">
                  <div className="empty-icon">
                    <Bookmark size={32} />
                  </div>

                  <h2>No saved opportunities yet</h2>
                  <p>
                    Save an opportunity from Discover Opportunities to see it here.
                  </p>

                  <button
                    className="primary-button"
                    onClick={() => setPage('Discover Opportunities')}
                  >
                    Discover opportunities
                  </button>
                </div>
              )}
            </>
          )}

          {page === 'Career Analytics' && <Analytics />}

          {page === 'Recruitment Timeline' && (
            <SimplePage
              title="Recruitment Timeline"
              description="Keep assessment dates, interview schedules and application deadlines organised here."
            />
          )}

          {page === 'Preparation Centre' && (
            <SimplePage
              title="Preparation Centre"
              description="Your space to organise coding, aptitude, SQL and technical interview preparation."
            />
          )}

          {page === 'Interview Preparation' && (
            <SimplePage
              title="Interview Preparation"
              description="Prepare for technical questions, HR rounds and mock interview practice."
            />
          )}

          {page === 'Career Planner' && (
            <SimplePage
              title="Career Planner"
              description="Set career goals and plan the skills you want to build next."
            />
          )}

          {page === 'My Profile' && (
            <SimplePage
              title="My Profile"
              description="Your student profile and career information can be added here."
            />
          )}

          {page === 'Settings' && (
            <SimplePage
              title="Settings"
              description="Account preferences and application settings will be available here."
            />
          )}

        </section>
      </main>

      <button
        className="bot-launcher"
        onClick={() => setBotOpen(!botOpen)}
      >
        <Bot size={23} />
      </button>

      {botOpen && (
        <div className="bot-panel">
          <div className="bot-header">
            <Bot size={20} />
            TrackBot

            <button onClick={() => setBotOpen(false)}>
              <X size={17} />
            </button>
          </div>

          <div className="bot-message">
            Hi! I'm TrackBot 👋 I can help you organise your applications and explore your career workspace.
          </div>

          <button
            className="bot-action"
            onClick={() => {
              setPage('Discover Opportunities');
              setBotOpen(false);
            }}
          >
            Explore opportunities
          </button>

          <button
            className="bot-action"
            onClick={() => {
              setPage('Preparation Centre');
              setBotOpen(false);
            }}
          >
            Explore preparation
          </button>
        </div>
      )}

    </div>
  );
}

export default App;


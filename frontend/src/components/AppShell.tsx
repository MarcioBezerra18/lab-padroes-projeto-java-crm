import {
  Avatar,
  Button,
  Divider,
  Tab,
  TabList,
  Toolbar,
  ToolbarButton,
  Tooltip,
} from '@fluentui/react-components';
import {
  HomeRegular,
  PeopleRegular,
  SignOutRegular,
  WeatherMoonRegular,
  WeatherSunnyRegular,
} from '@fluentui/react-icons';
import { motion } from 'framer-motion';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useThemeMode } from '../contexts/ThemeContext';

export function AppShell() {
  const { user, signOut } = useAuth();
  const { mode, toggleMode } = useThemeMode();
  const navigate = useNavigate();
  const location = useLocation();
  const selectedTab = location.pathname.startsWith('/clients/') ? 'details' : 'clients';

  async function handleSignOut(): Promise<void> {
    await signOut();
    navigate('/login');
  }

  return (
    <div className="app-frame">
      <header className="app-header">
        <Toolbar className="app-header__toolbar">
          <Button
            appearance="subtle"
            className="brand-lockup"
            onClick={() => navigate('/')}
            aria-label="CRM Central - página inicial"
          >
            <span className="brand-lockup__mark">C</span>
            <span>CRM Central</span>
          </Button>
          <span className="header-spacer" />
          <span className="signed-in-name">{user?.name}</span>
          <Avatar name={user?.name ?? 'Ana Silva'} size={32} color="brand" />
          <Tooltip content={mode === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'} relationship="label">
            <ToolbarButton
              aria-label={mode === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
              icon={mode === 'dark' ? <WeatherSunnyRegular /> : <WeatherMoonRegular />}
              onClick={toggleMode}
            />
          </Tooltip>
          <Tooltip content="Sair da conta" relationship="label">
            <ToolbarButton aria-label="Sair da conta" icon={<SignOutRegular />} onClick={() => void handleSignOut()} />
          </Tooltip>
        </Toolbar>
      </header>
      <div className="app-body">
        <aside className="sidebar">
          <TabList
            vertical
            selectedValue={selectedTab}
            onTabSelect={(_, data) => navigate(data.value === 'clients' ? '/' : '/clients/ana-paula-souza')}
            aria-label="Navegação principal"
          >
            <Tab value="clients" icon={<PeopleRegular />}>Clientes</Tab>
            <Tab value="details" icon={<HomeRegular />}>Detalhes</Tab>
          </TabList>
          <Divider className="sidebar-divider" />
          <Button appearance="subtle" className="sidebar-help" onClick={() => navigate('/')}>
            <PeopleRegular /> Carteira comercial
          </Button>
        </aside>
        <motion.main
          className="page-main"
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
}

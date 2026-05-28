import { ConfigProvider } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import WorkLogPage from './pages/WorkLogPage';

function App() {
  return (
    <ConfigProvider locale={ruRU}>
      <WorkLogPage />
    </ConfigProvider>
  );
}

export default App;
import { useState } from 'react';
import { Layout, Typography } from 'antd';

const { Header, Content } = Layout;
const { Title } = Typography;

function WorkLogPage() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#001529', padding: '0 50px' }}>
        <Title level={3} style={{ color: '#fff', margin: 0 }}>
          Журнал работ на строительном объекте
        </Title>
      </Header>
      <Content style={{ padding: '50px' }}>
        <div style={{ background: '#fff', padding: '24px', borderRadius: '8px' }}>
          <Title level={4}>Список записей журнала</Title>
          <p>Загрузка...</p>
        </div>
      </Content>
    </Layout>
  );
}

export default WorkLogPage;
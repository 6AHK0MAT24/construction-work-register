import { useState, useEffect } from 'react';
import { Layout, Typography, Button, Modal, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import WorkLogList from '../components/WorkLogList';
import WorkLogForm from '../components/WorkLogForm';
import { WorkLog, CreateWorkLogDto } from '../types';
import { workLogsApi } from '../services/api';

const { Header, Content } = Layout;
const { Title } = Typography;

function WorkLogPage() {
  const [workLogs, setWorkLogs] = useState<WorkLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<WorkLog | undefined>();
  const [formLoading, setFormLoading] = useState(false);
  const [filterStartDate, setFilterStartDate] = useState<string>();
  const [filterEndDate, setFilterEndDate] = useState<string>();

  useEffect(() => {
    loadWorkLogs();
  }, [filterStartDate, filterEndDate]);

  const loadWorkLogs = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (filterStartDate) params.startDate = filterStartDate;
      if (filterEndDate) params.endDate = filterEndDate;
      const data = await workLogsApi.getAll(params);
      setWorkLogs(data);
    } catch (error) {
      message.error('Ошибка при загрузке списка записей');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingRecord(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (record: WorkLog) => {
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await workLogsApi.delete(id);
      await loadWorkLogs();
    } catch (error) {
      throw error;
    }
  };

  const handleFormSubmit = async (values: CreateWorkLogDto) => {
    try {
      setFormLoading(true);
      if (editingRecord) {
        await workLogsApi.update(editingRecord.id, values);
        message.success('Запись успешно обновлена');
      } else {
        await workLogsApi.create(values);
        message.success('Запись успешно создана');
      }
      setIsModalOpen(false);
      await loadWorkLogs();
    } catch (error) {
      throw error;
    } finally {
      setFormLoading(false);
    }
  };

  const handleModalCancel = () => {
    setIsModalOpen(false);
    setEditingRecord(undefined);
  };

  const handleFilterChange = (startDate?: string, endDate?: string) => {
    setFilterStartDate(startDate);
    setFilterEndDate(endDate);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#001529', padding: '0 50px' }}>
        <Title level={3} style={{ color: '#fff', margin: 0 }}>
          Журнал работ на строительном объекте
        </Title>
      </Header>
      <Content style={{ padding: '50px' }}>
        <div style={{ background: '#fff', padding: '24px', borderRadius: '8px' }}>
          <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Title level={4} style={{ margin: 0 }}>
              Список записей журнала
            </Title>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
              Добавить запись
            </Button>
          </div>
          <WorkLogList
            data={workLogs}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onFilterChange={handleFilterChange}
          />
        </div>
      </Content>

      <Modal
        title={editingRecord ? 'Редактирование записи' : 'Создание записи'}
        open={isModalOpen}
        onCancel={handleModalCancel}
        footer={null}
        width={600}
      >
        <WorkLogForm
          initialValues={editingRecord}
          onSubmit={handleFormSubmit}
          onCancel={handleModalCancel}
          loading={formLoading}
        />
      </Modal>
    </Layout>
  );
}

export default WorkLogPage;
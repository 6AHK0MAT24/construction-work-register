import { useState } from 'react';
import { Table, Button, Space, Popconfirm, message, DatePicker, Card } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { WorkLog } from '../types';

const { RangePicker } = DatePicker;

interface WorkLogListProps {
  data: WorkLog[];
  loading: boolean;
  onEdit: (record: WorkLog) => void;
  onDelete: (id: number) => Promise<void>;
  onFilterChange: (startDate?: string, endDate?: string) => void;
}

function WorkLogList({ data, loading, onEdit, onDelete, onFilterChange }: WorkLogListProps) {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>(null);

  const handleDateRangeChange = (dates: any) => {
    setDateRange(dates);
    if (dates && dates[0] && dates[1]) {
      onFilterChange(dates[0].format('YYYY-MM-DD'), dates[1].format('YYYY-MM-DD'));
    } else {
      onFilterChange();
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await onDelete(id);
      message.success('Запись успешно удалена');
    } catch (error) {
      message.error('Ошибка при удалении записи');
    }
  };

  const columns = [
    {
      title: 'Дата',
      dataIndex: 'date',
      key: 'date',
      sorter: (a: WorkLog, b: WorkLog) => new Date(a.date).getTime() - new Date(b.date).getTime(),
      render: (date: string) => dayjs(date).format('DD.MM.YYYY'),
    },
    {
      title: 'Вид работ',
      dataIndex: 'workName',
      key: 'workName',
      sorter: (a: WorkLog, b: WorkLog) => a.workName.localeCompare(b.workName),
    },
    {
      title: 'Объём',
      dataIndex: 'volume',
      key: 'volume',
      render: (volume: number, record: WorkLog) => `${volume} ${record.unit}`,
    },
    {
      title: 'Исполнитель',
      dataIndex: 'executor',
      key: 'executor',
      sorter: (a: WorkLog, b: WorkLog) => a.executor.localeCompare(b.executor),
    },
    {
      title: 'Действия',
      key: 'actions',
      render: (_: any, record: WorkLog) => (
        <Space size="middle">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          >
            Редактировать
          </Button>
          <Popconfirm
            title="Вы уверены, что хотите удалить эту запись?"
            onConfirm={() => handleDelete(record.id)}
            okText="Да"
            cancelText="Нет"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              Удалить
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Card style={{ marginBottom: 16 }}>
        <Space>
          <span>Фильтр по дате:</span>
          <RangePicker
            value={dateRange}
            onChange={handleDateRangeChange}
            format="DD.MM.YYYY"
          />
        </Space>
      </Card>
      <Table
        columns={columns}
        dataSource={data}
        loading={loading}
        rowKey="id"
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showTotal: (total) => `Всего ${total} записей`,
        }}
      />
    </>
  );
}

export default WorkLogList;
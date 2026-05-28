import { useEffect, useState } from 'react';
import { Form, Input, InputNumber, Select, Button, message } from 'antd';
import dayjs from 'dayjs';
import { WorkLog, WorkType, CreateWorkLogDto } from '../types';
import { workTypesApi } from '../services/api';

const { Option } = Select;

interface WorkLogFormProps {
  initialValues?: WorkLog;
  onSubmit: (values: CreateWorkLogDto) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

function WorkLogForm({ initialValues, onSubmit, onCancel, loading }: WorkLogFormProps) {
  const [form] = Form.useForm();
  const [workTypes, setWorkTypes] = useState<WorkType[]>([]);
  const [loadingWorkTypes, setLoadingWorkTypes] = useState(false);

  useEffect(() => {
    loadWorkTypes();
  }, []);

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        ...initialValues,
        date: dayjs(initialValues.date),
      });
    }
  }, [initialValues, form]);

  const loadWorkTypes = async () => {
    try {
      setLoadingWorkTypes(true);
      const data = await workTypesApi.getAll();
      setWorkTypes(data);
    } catch (error) {
      message.error('Ошибка при загрузке видов работ');
    } finally {
      setLoadingWorkTypes(false);
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      const submitData: CreateWorkLogDto = {
        date: values.date.format('YYYY-MM-DD'),
        workName: values.workName,
        volume: values.volume,
        unit: values.unit,
        executor: values.executor,
        workTypeId: values.workTypeId,
      };
      await onSubmit(submitData);
      form.resetFields();
    } catch (error) {
      message.error('Ошибка при сохранении записи');
    }
  };

  const handleWorkTypeChange = (value: number) => {
    const selectedWorkType = workTypes.find((wt) => wt.id === value);
    if (selectedWorkType) {
      form.setFieldsValue({
        workName: selectedWorkType.name,
        unit: selectedWorkType.unit,
      });
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={{
        date: dayjs(),
        unit: 'шт.',
      }}
    >
      <Form.Item
        label="Дата"
        name="date"
        rules={[{ required: true, message: 'Пожалуйста, выберите дату' }]}
      >
        <input type="date" style={{ width: '100%', padding: '8px', border: '1px solid #d9d9d9', borderRadius: '4px' }} />
      </Form.Item>

      <Form.Item
        label="Вид работ"
        name="workTypeId"
      >
        <Select
          placeholder="Выберите вид работ"
          loading={loadingWorkTypes}
          allowClear
          onChange={handleWorkTypeChange}
        >
          {workTypes.map((workType) => (
            <Option key={workType.id} value={workType.id}>
              {workType.name} ({workType.unit})
            </Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        label="Наименование работ"
        name="workName"
        rules={[{ required: true, message: 'Пожалуйста, введите наименование работ' }]}
      >
        <Input placeholder="Например: Кладка перегородок" />
      </Form.Item>

      <Form.Item
        label="Объём"
        name="volume"
        rules={[{ required: true, message: 'Пожалуйста, введите объём' }]}
      >
        <InputNumber
          style={{ width: '100%' }}
          placeholder="Например: 24"
          min={0}
          step={0.01}
        />
      </Form.Item>

      <Form.Item
        label="Единица измерения"
        name="unit"
        rules={[{ required: true, message: 'Пожалуйста, введите единицу измерения' }]}
      >
        <Input placeholder="Например: м³" />
      </Form.Item>

      <Form.Item
        label="Исполнитель (ФИО)"
        name="executor"
        rules={[{ required: true, message: 'Пожалуйста, введите ФИО исполнителя' }]}
      >
        <Input placeholder="Например: Иванов И.И." />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading} style={{ marginRight: 8 }}>
          {initialValues ? 'Сохранить' : 'Создать'}
        </Button>
        <Button onClick={onCancel}>
          Отмена
        </Button>
      </Form.Item>
    </Form>
  );
}

export default WorkLogForm;
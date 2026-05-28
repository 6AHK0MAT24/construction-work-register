import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { WorkLog } from '../entities/WorkLog';

const workLogRepository = AppDataSource.getRepository(WorkLog);

export class WorkLogController {
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const { startDate, endDate } = req.query;

      const queryBuilder = workLogRepository
        .createQueryBuilder('workLog')
        .leftJoinAndSelect('workLog.workType', 'workType')
        .orderBy('workLog.date', 'DESC')
        .addOrderBy('workLog.createdAt', 'DESC');

      if (startDate) {
        queryBuilder.andWhere('workLog.date >= :startDate', { startDate });
      }

      if (endDate) {
        queryBuilder.andWhere('workLog.date <= :endDate', { endDate });
      }

      const workLogs = await queryBuilder.getMany();

      res.json(workLogs);
    } catch (error) {
      console.error('Error fetching work logs:', error);
      res.status(500).json({ message: 'Ошибка при получении списка записей' });
    }
  }

  static async getById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const workLog = await workLogRepository.findOne({
        where: { id: Number(id) },
        relations: ['workType'],
      });

      if (!workLog) {
        res.status(404).json({ message: 'Запись не найдена' });
        return;
      }

      res.json(workLog);
    } catch (error) {
      console.error('Error fetching work log:', error);
      res.status(500).json({ message: 'Ошибка при получении записи' });
    }
  }

  static async create(req: Request, res: Response): Promise<void> {
    try {
      const { date, workName, volume, unit, executor, workTypeId } = req.body;

      // Валидация обязательных полей
      if (!date || !workName || !volume || !unit || !executor) {
        res.status(400).json({ message: 'Все поля обязательны для заполнения' });
        return;
      }

      const workLog = workLogRepository.create({
        date: new Date(date),
        workName,
        volume: Number(volume),
        unit,
        executor,
        workTypeId: workTypeId ? Number(workTypeId) : null,
      });

      const savedWorkLog = await workLogRepository.save(workLog);

      const result = await workLogRepository.findOne({
        where: { id: savedWorkLog.id },
        relations: ['workType'],
      });

      res.status(201).json(result);
    } catch (error) {
      console.error('Error creating work log:', error);
      res.status(500).json({ message: 'Ошибка при создании записи' });
    }
  }

  static async update(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { date, workName, volume, unit, executor, workTypeId } = req.body;

      const workLog = await workLogRepository.findOne({
        where: { id: Number(id) },
      });

      if (!workLog) {
        res.status(404).json({ message: 'Запись не найдена' });
        return;
      }

      if (date) workLog.date = new Date(date);
      if (workName) workLog.workName = workName;
      if (volume !== undefined) workLog.volume = Number(volume);
      if (unit) workLog.unit = unit;
      if (executor) workLog.executor = executor;
      if (workTypeId !== undefined) workLog.workTypeId = workTypeId ? Number(workTypeId) : null;

      const updatedWorkLog = await workLogRepository.save(workLog);

      const result = await workLogRepository.findOne({
        where: { id: updatedWorkLog.id },
        relations: ['workType'],
      });

      res.json(result);
    } catch (error) {
      console.error('Error updating work log:', error);
      res.status(500).json({ message: 'Ошибка при обновлении записи' });
    }
  }

  static async delete(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const workLog = await workLogRepository.findOne({
        where: { id: Number(id) },
      });

      if (!workLog) {
        res.status(404).json({ message: 'Запись не найдена' });
        return;
      }

      await workLogRepository.remove(workLog);

      res.status(204).send();
    } catch (error) {
      console.error('Error deleting work log:', error);
      res.status(500).json({ message: 'Ошибка при удалении записи' });
    }
  }
}
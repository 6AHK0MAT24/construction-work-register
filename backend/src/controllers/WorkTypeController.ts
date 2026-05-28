import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { WorkType } from '../entities/WorkType';

const workTypeRepository = AppDataSource.getRepository(WorkType);

export class WorkTypeController {
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const workTypes = await workTypeRepository.find({
        order: { name: 'ASC' },
      });

      res.json(workTypes);
    } catch (error) {
      console.error('Error fetching work types:', error);
      res.status(500).json({ message: 'Ошибка при получении списка видов работ' });
    }
  }

  static async getById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const workType = await workTypeRepository.findOne({
        where: { id: Number(id) },
      });

      if (!workType) {
        res.status(404).json({ message: 'Вид работ не найден' });
        return;
      }

      res.json(workType);
    } catch (error) {
      console.error('Error fetching work type:', error);
      res.status(500).json({ message: 'Ошибка при получении вида работ' });
    }
  }
}
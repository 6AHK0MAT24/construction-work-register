export interface WorkLog {
  id: number;
  date: string;
  workName: string;
  volume: number;
  unit: string;
  executor: string;
  workTypeId?: number;
  createdAt: string;
  updatedAt: string;
}

export interface WorkType {
  id: number;
  name: string;
  unit: string;
}

export interface CreateWorkLogDto {
  date: string;
  workName: string;
  volume: number;
  unit: string;
  executor: string;
  workTypeId?: number;
}

export interface UpdateWorkLogDto extends Partial<CreateWorkLogDto> {}
import { IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export const PRIORITIES = ['low', 'medium', 'high'] as const;
export type TaskPriority = (typeof PRIORITIES)[number];

export class CreateTaskDto {
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsIn(PRIORITIES)
  priority: TaskPriority;
}

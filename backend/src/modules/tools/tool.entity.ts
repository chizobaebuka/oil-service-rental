import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ToolStatus } from '../../common/enums/tool-status.enum';

@Entity('tools')
export class Tool {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    category: string;

    @Column({ unique: true })
    serialNumber: string;

    @Column({
        type: 'enum',
        enum: ToolStatus,
        default: ToolStatus.AVAILABLE,
    })
    status: ToolStatus;

    @Column({ type: 'date', nullable: true })
    calibrationDueDate: Date;

    @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
    costPerDay: number;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}

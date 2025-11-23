import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { InventoryTransactionType } from '../../common/enums/inventory-transaction-type.enum';
import { Tool } from '../tools/tool.entity';
import { Job } from '../jobs/job.entity';
import { User } from '../users/user.entity';

@Entity('inventory_transactions')
export class InventoryTransaction {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    toolId: string;

    @ManyToOne(() => Tool)
    @JoinColumn({ name: 'toolId' })
    tool: Tool;

    @Column()
    jobId: string;

    @ManyToOne(() => Job)
    @JoinColumn({ name: 'jobId' })
    job: Job;

    @Column({
        type: 'enum',
        enum: InventoryTransactionType,
    })
    type: InventoryTransactionType;

    @Column({ default: 1 })
    quantity: number;

    @Column()
    userId: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'userId' })
    user: User;

    @CreateDateColumn()
    timestamp: Date;
}

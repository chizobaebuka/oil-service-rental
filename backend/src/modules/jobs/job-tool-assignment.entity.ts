import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Job } from './job.entity';
import { Tool } from '../tools/tool.entity';

export enum AssignmentStatus {
    PLANNED = 'planned',
    OUT = 'out',
    RETURNED = 'returned',
    LOST = 'lost',
    DAMAGED = 'damaged',
}

@Entity('job_tool_assignments')
export class JobToolAssignment {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    jobId: string;

    @ManyToOne(() => Job, (job) => job.toolAssignments)
    @JoinColumn({ name: 'jobId' })
    job: Job;

    @Column()
    toolId: string;

    @ManyToOne(() => Tool)
    @JoinColumn({ name: 'toolId' })
    tool: Tool;

    @Column({
        type: 'enum',
        enum: AssignmentStatus,
        default: AssignmentStatus.PLANNED,
    })
    status: AssignmentStatus;

    @Column({ type: 'timestamp', nullable: true })
    plannedOutDate: Date;

    @Column({ type: 'timestamp', nullable: true })
    plannedReturnDate: Date;

    @Column({ type: 'timestamp', nullable: true })
    actualOutDate: Date;

    @Column({ type: 'timestamp', nullable: true })
    actualReturnDate: Date;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}

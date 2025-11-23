import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Job } from './job.entity';

@Entity('job_manifests')
export class JobManifest {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    jobId: string;

    @ManyToOne(() => Job, (job) => job.manifests)
    @JoinColumn({ name: 'jobId' })
    job: Job;

    @Column()
    qrCodeValue: string;

    @Column()
    qrCodeUrl: string;

    @CreateDateColumn()
    generatedAt: Date;
}

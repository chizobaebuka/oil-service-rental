import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { JobStatus } from '../../common/enums/job-status.enum';
import { Client } from '../clients/client.entity';
import { Location } from '../locations/location.entity';
import { User } from '../users/user.entity';
import { JobManifest } from './job-manifest.entity';
import { JobToolAssignment } from './job-tool-assignment.entity';

@Entity('jobs')
export class Job {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    jobCode: string;

    @Column()
    description: string;

    @Column({
        type: 'enum',
        enum: JobStatus,
        default: JobStatus.PLANNED,
    })
    status: JobStatus;

    @Column({ type: 'timestamp' })
    scheduledStartDate: Date;

    @Column({ type: 'timestamp' })
    scheduledEndDate: Date;

    @Column()
    clientId: string;

    @ManyToOne(() => Client)
    @JoinColumn({ name: 'clientId' })
    client: Client;

    @Column()
    locationId: string;

    @ManyToOne(() => Location)
    @JoinColumn({ name: 'locationId' })
    location: Location;

    @Column()
    createdById: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'createdById' })
    createdBy: User;

    @Column({ nullable: true })
    supervisorId: string;

    @ManyToOne(() => User, { nullable: true })
    @JoinColumn({ name: 'supervisorId' })
    supervisor: User;

    @OneToMany(() => JobToolAssignment, (assignment: JobToolAssignment) => assignment.job)
    toolAssignments: JobToolAssignment[];

    @OneToMany(() => JobManifest, (manifest: JobManifest) => manifest.job)
    manifests: JobManifest[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}

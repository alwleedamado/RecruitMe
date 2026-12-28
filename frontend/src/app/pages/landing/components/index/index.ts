import { CommonModule } from '@angular/common';
import { Component, inject, Injectable, OnInit, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { DataViewModule } from 'primeng/dataview';
import { JobPostingService } from '../../../service/jobPosting.service';
import { JobPostingDto } from '@/app/models/jobPosting.model';
@Component({
    selector: 'app-index',
    standalone: true,
    imports: [CommonModule, ButtonModule, InputTextModule, TagModule, DataViewModule],
    providers: [JobPostingService],
    styleUrl:"./index.styles.scss",
    templateUrl: './index.template.html'
})
export class Index implements OnInit {
    private jobPostingService = inject(JobPostingService);
    jobPostings = signal<JobPostingDto[]>([]);

    ngOnInit(): void {
        this.jobPostings = this.jobPostingService.list;
        this.jobPostingService.loadList();
    }
}

import { JobPostingDto } from '@/app/models/jobPosting.model';
import { Component, inject, OnInit, signal } from '@angular/core';
import { JobPostingService } from '../../service/jobPosting.service';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector: 'app-job-details',
    template: `<div class="">

    </div> `
})
export class JobDetails implements OnInit {
    private jobPostingService = inject(JobPostingService);
    private route = inject(ActivatedRoute);
    protected job = signal<JobPostingDto|null>(null);
    
    ngOnInit(): void {
        const id = Number.parseInt(this.route.snapshot.paramMap.get("id")!, 10);
        this.jobPostingService.getById(id).subscribe(res => this.job.set(res));
    }
}

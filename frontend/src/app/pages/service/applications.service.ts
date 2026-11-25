import { Injectable, signal, Signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpEvent } from '@angular/common/http';
import { DataService } from './DataService';
import { ApplicationDto, CreateApplication } from '@/app/models/application.model';
import { environment } from '@/environments/environment';
import { CvUploadResponse } from '@/app/core/models/cv-upload.model';

@Injectable()
export class ApplicationsService extends DataService<ApplicationDto> {
    protected endpoint: string = 'applications';
    constructor(httpClient: HttpClient) {
        super(httpClient);
    }

    submitApplication(value: CreateApplication) {
        return this.httpClient.post(`${this.apiUrl}/${this.endpoint}/submit`, value);
    }

    uploadCv(formData: FormData): Observable<HttpEvent<CvUploadResponse>> {
        return this.httpClient.post<CvUploadResponse>(`${this.apiUrl}/${this.endpoint}/uploadCv`, formData, {
            reportProgress: true,
            observe: 'events'
        });
    }

    getCv(uri: string) {
        return this.httpClient.get(`${this.apiUrl}/${uri}`, { responseType: 'blob'});
    }
}

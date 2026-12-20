import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpEvent } from '@angular/common/http';
import { DataService } from './DataService';
import { ApplicationDto, SubmitApplication } from '@/app/models/application.model';
import { CvUploadResponse } from '@/app/models/cv-upload.model';

@Injectable()
export class ApplicationsService extends DataService<ApplicationDto> {
    protected endpoint: string = 'applications';
    constructor(httpClient: HttpClient) {
        super(httpClient);
    }

    submitApplication(value: SubmitApplication) {
        return this.httpClient.post(`${this.apiUrl}/${this.endpoint}/submit`, value);
    }

    rejectApplication(value: {id: number}) {
        return this.httpClient.post(`${this.apiUrl}/${this.endpoint}/reject`, value);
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

    acceptApplication(id: number) {
       return  this.httpClient.post(`${this.apiUrl}/${this.endpoint}/accept`, { id })
    }
}

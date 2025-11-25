import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FirebaseService } from '../../services/firebase.service';

@Component({
  selector: 'app-incident-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './incident-report.html',
  styleUrl: './incident-report.css'
})
export class IncidentReport implements OnInit {
  records: any[] = [];
  isEditing = false;
  editId: string | null = null;
  
  formData = {
    date: '',
    location: '',
    incidentType: '',
    damageLevel: '',
    remarks: ''
  };

  constructor(private firebaseService: FirebaseService) { }

  ngOnInit(): void {
    this.loadRecords();
  }

  loadRecords() {
    this.firebaseService.getCollection('disaster_incidents').subscribe(data => {
      this.records = data;
    });
  }

  handleSubmit() {
    if (!this.formData.date || !this.formData.location || !this.formData.incidentType || !this.formData.damageLevel) {
      alert('Please fill in all required fields');
      return;
    }

    if (this.isEditing && this.editId) {
      this.firebaseService.updateDocument('disaster_incidents', this.editId, this.formData)
        .then(() => {
          alert('Record updated successfully!');
          this.resetForm();
        });
    } else {
      this.firebaseService.addDocument('disaster_incidents', this.formData)
        .then(() => {
          alert('Record added successfully!');
          this.resetForm();
        });
    }
  }

  handleEdit(record: any) {
    this.formData = { 
      date: record.date,
      location: record.location,
      incidentType: record.incidentType,
      damageLevel: record.damageLevel,
      remarks: record.remarks
    };
    this.isEditing = true;
    this.editId = record.id;
  }

  handleDelete(id: string) {
    if (confirm('Are you sure you want to delete this record?')) {
      this.firebaseService.deleteDocument('disaster_incidents', id)
        .then(() => alert('Record deleted successfully!'));
    }
  }

  resetForm() {
    this.formData = {
      date: '',
      location: '',
      incidentType: '',
      damageLevel: '',
      remarks: ''
    };
    this.isEditing = false;
    this.editId = null;
  }
}
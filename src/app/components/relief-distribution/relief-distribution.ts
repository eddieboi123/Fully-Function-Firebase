import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FirebaseService } from '../../services/firebase.service';

@Component({
  selector: 'app-relief-distribution',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './relief-distribution.html',
  styleUrl: './relief-distribution.css'
})
export class ReliefDistribution implements OnInit {
  records: any[] = [];
  isEditing = false;
  editId: string | null = null;
  
  formData = {
    date: '',
    barangay: '',
    numberOfFamilies: '',
    reliefItems: '',
    distributedBy: ''
  };

  constructor(private firebaseService: FirebaseService) { }

  ngOnInit(): void {
    this.loadRecords();
  }

  loadRecords() {
    this.firebaseService.getCollection('relief_distribution').subscribe(data => {
      this.records = data;
    });
  }

  handleSubmit() {
    if (!this.formData.date || !this.formData.barangay || !this.formData.numberOfFamilies || !this.formData.reliefItems || !this.formData.distributedBy) {
      alert('Please fill in all required fields');
      return;
    }

    if (this.isEditing && this.editId) {
      this.firebaseService.updateDocument('relief_distribution', this.editId, this.formData)
        .then(() => {
          alert('Record updated successfully!');
          this.resetForm();
        });
    } else {
      this.firebaseService.addDocument('relief_distribution', this.formData)
        .then(() => {
          alert('Record added successfully!');
          this.resetForm();
        });
    }
  }

  handleEdit(record: any) {
    this.formData = { 
      date: record.date,
      barangay: record.barangay,
      numberOfFamilies: record.numberOfFamilies,
      reliefItems: record.reliefItems,
      distributedBy: record.distributedBy
    };
    this.isEditing = true;
    this.editId = record.id;
  }

  handleDelete(id: string) {
    if (confirm('Are you sure you want to delete this record?')) {
      this.firebaseService.deleteDocument('relief_distribution', id)
        .then(() => alert('Record deleted successfully!'));
    }
  }

  resetForm() {
    this.formData = {
      date: '',
      barangay: '',
      numberOfFamilies: '',
      reliefItems: '',
      distributedBy: ''
    };
    this.isEditing = false;
    this.editId = null;
  }
}
/**
 * School CMS Scalability Placeholders
 * This file acts as a structural reference for future modules:
 * - Students Management
 * - Attendance System
 * - Fees Ledger
 * - Results/Gradebooks
 * - Library Database
 * - Transport Logistics
 * 
 * To activate any module, uncomment and register the respective schema.
 */

const mongoose = require('mongoose');

// =========================================================================
// 1. STUDENT SCHEMA
// =========================================================================
const studentSchema = new mongoose.Schema({
  admissionNo: { type: String, unique: true, required: true },
  name: { type: String, required: true },
  class: { type: String, required: true },
  section: { type: String, default: 'A' },
  dob: { type: Date, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  parentName: { type: String, required: true },
  contactNo: { type: String, required: true },
  email: { type: String },
  address: { type: String },
  active: { type: Boolean, default: true }
}, { timestamps: true });

// =========================================================================
// 2. ATTENDANCE SCHEMA
// =========================================================================
const attendanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  date: { type: Date, required: true },
  status: { type: String, enum: ['Present', 'Absent', 'Late', 'Half-Day'], required: true },
  remarks: { type: String }
}, { timestamps: true });

// =========================================================================
// 3. FEE SCHEMA
// =========================================================================
const feeSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  invoiceNo: { type: String, unique: true, required: true },
  title: { type: String, required: true }, // e.g., "Term 1 Tuition Fee"
  amount: { type: Number, required: true },
  dueDate: { type: Date, required: true },
  status: { type: String, enum: ['Unpaid', 'Partially Paid', 'Paid'], default: 'Unpaid' },
  paidAmount: { type: Number, default: 0 },
  paymentMethod: { type: String, enum: ['Cash', 'Bank Transfer', 'Online Card', 'Cheque'] },
  paymentDate: { type: Date }
}, { timestamps: true });

// =========================================================================
// 4. RESULT SCHEMA
// =========================================================================
const resultSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  examTerm: { type: String, required: true }, // e.g., "Final Examination 2026"
  subjectMarks: [{
    subject: { type: String, required: true },
    marksObtained: { type: Number, required: true },
    maxMarks: { type: Number, default: 100 },
    passingMarks: { type: Number, default: 33 }
  }],
  totalPercentage: { type: Number },
  grade: { type: String },
  remarks: { type: String }
}, { timestamps: true });

// =========================================================================
// 5. LIBRARY BOOK SCHEMA
// =========================================================================
const libraryBookSchema = new mongoose.Schema({
  isbn: { type: String, unique: true },
  title: { type: String, required: true },
  author: { type: String, required: true },
  publisher: { type: String },
  copiesAvailable: { type: Number, default: 1 },
  totalCopies: { type: Number, default: 1 },
  category: { type: String },
  rackNo: { type: String }
}, { timestamps: true });

// =========================================================================
// 6. TRANSPORT ROUTE SCHEMA
// =========================================================================
const transportRouteSchema = new mongoose.Schema({
  routeName: { type: String, required: true }, // e.g., "Route 10 - Sector A to School"
  busNumber: { type: String, required: true },
  driverName: { type: String, required: true },
  driverPhone: { type: String, required: true },
  stops: [{
    stopName: { type: String, required: true },
    pickupTime: { type: String },
    monthlyFee: { type: Number }
  }]
}, { timestamps: true });

module.exports = {
  StudentPlaceholder: mongoose.models.Student || mongoose.model('Student', studentSchema),
  AttendancePlaceholder: mongoose.models.Attendance || mongoose.model('Attendance', attendanceSchema),
  FeePlaceholder: mongoose.models.Fee || mongoose.model('Fee', feeSchema),
  ResultPlaceholder: mongoose.models.Result || mongoose.model('Result', resultSchema),
  LibraryBookPlaceholder: mongoose.models.LibraryBook || mongoose.model('LibraryBook', libraryBookSchema),
  TransportRoutePlaceholder: mongoose.models.TransportRoute || mongoose.model('TransportRoute', transportRouteSchema)
};

import React from 'react';
import './AdmissionProcess.css';

const AdmissionProcess = () => {
  return (
    <section className="admission-process">
      <h2>Admission Process</h2>
      <div className="steps">
        <div className="step">
          <div className="step-icon">
            <i className="fas fa-comments"></i>
          </div>
          <h3>Inquiry & Counseling</h3>
        </div>
        <div className="step">
          <div className="step-icon">
            <i className="fas fa-tasks"></i>
          </div>
          <h3>Eligibility</h3>
        </div>
        <div className="step">
          <div className="step-icon">
            <i className="fas fa-file-alt"></i>
          </div>
          <h3>Application</h3>
        </div>
        <div className="step">
          <div className="step-icon">
            <i className="fas fa-file-upload"></i>
          </div>
          <h3>Document Submission</h3>
        </div>
      </div>
    </section>
  );
};

export default AdmissionProcess;
"use client";

import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";

export default function FormPage() {
  const [formData, setFormData] = useState({
    // Patient Details
    patientName: "",
    gender: "",
    relationship: "",
    dateOfBirth: "",
    age: "",
    patientMobileNo: "",
    attendingRelativeMobile: "",
    policyNo: "",
    familyPhysicianName: "",
    physicianMobile: "",
    mediclaim: "",
    otherInsuranceCompany: "",
    otherPolicyNo: "",
    providerMobile: "",
    providerMailId: "",
    // Hospitalization Details
    treatingDoctorName: "",
    doctorMobile: "",
    probableDateOfAdmission: "",
    classOfAccommodation: "",
    estimatedDays: "",
    dateOfFirstConsultation: "",
    presentComplaints: "",
    durationOfAilment: "",
    pastHistoryOfAilment: "",
    clinicalFindingsBP: "",
    clinicalFindingsPulseRate: "",
    clinicalFindingsTemperature: "",
    clinicalFindingsRespiratoryRate: "",
    clinicalFindingsCardiocVascular: "",
    clinicalFindingsPerAbdomen: "",
    selectDiagnosis: "",
    provisionalDiagnosis: "",
    nameOfSurgery: "",
    investigations: "",
    icdPCSCode1: "",
    icdPCSCode2: "",
    treatmentDetails: "",
    clinicalFindingsOthers: "",
    inCaseOfAccidentIsItRTA: "",
    howDidInjuryOccur: "",
    dateOfInjury: "",
    reportedToPolice: "",
    fIRNo: "",
    testConductedToEstablishThis: "",
    injuryDiseaseSubstanceAbuse: "",
    inCaseOfMaternity: "",
    lmpDate: "",
    dateOfDelivery: "",
    proposedLineOfTreatment: "",
    routeOfAdministration: "",
    admissionType: "",
    // Past History
    hypertension: "",
    hypertensionDays: "Days",
    corpdAsthma: "",
    corpdAsthmaDays: "Days",
    drugAbuse: "",
    drugAbuseDays: "Days",
    tobaccoChewinG: "",
    tobaccoChewinGDays: "Days",
    osteoarthritis: "",
    osteoarthritisDays: "Days",
    diabetesMellitus: "",
    diabetesMellitusDays: "Days",
    cancer: "",
    cancerDays: "Days",
    hivStdRelated: "",
    hivStdRelatedDays: "Days",
    ghudiaChewing: "",
    ghudiaChewingDays: "Days",
    anyOtherDisease: "",
    anyOtherDiseaseType: "",
    anyOtherDiseaseSelect: "Select",
    ischemicHeartDisease: "",
    ischemicHeartDiseaseDays: "Days",
    alcoholism: "",
    alcoholismDays: "Days",
    smoking: "",
    smokingDays: "Days",
    hyperlipidemias: "",
    hyperlipidemasDays: "Days",
    othersHistory: "",
    othersHistoryDays: "Days",
    // Billing Information
    perDayRoomRent: "",
    perDayIcuCharges: "",
    investigationCharges: "",
    consultationCharges: "",
    medicinesConsumables: "",
    allInclusivePackageCharges: "",
    professionalFeeSurgeon: "",
    otCharges: "",
    costOfImplants: "",
    totalEstimatedCost: "",
  });
  const [currentTab, setCurrentTab] = useState("patient-details");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    // Handle submission
  };

  return (
    <div className="min-h-screen bg-gray-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto bg-white overflow-hidden border border-gray-300">
        {/* Form */}
        <form onSubmit={handleSubmit} className="p-0">
          <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 gap-0 bg-white border-b border-gray-300 rounded-none p-0 h-auto">
              <TabsTrigger value="patient-details" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=inactive]:bg-gray-100 data-[state=inactive]:text-gray-700 rounded-none border-r border-gray-300 py-2 px-4 text-sm font-medium">
                Patient Details
              </TabsTrigger>
              <TabsTrigger value="hospitalization" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=inactive]:bg-gray-100 data-[state=inactive]:text-gray-700 rounded-none border-r border-gray-300 py-2 px-4 text-sm font-medium">
                Hospitalization Details
              </TabsTrigger>
              <TabsTrigger value="past-history" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=inactive]:bg-gray-100 data-[state=inactive]:text-gray-700 rounded-none border-r border-gray-300 py-2 px-4 text-sm font-medium">
                Past History & Billing
              </TabsTrigger>
              <TabsTrigger value="documents" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=inactive]:bg-gray-100 data-[state=inactive]:text-gray-700 rounded-none py-2 px-4 text-sm font-medium">
                Add Documents
              </TabsTrigger>
            </TabsList>

            {/* Patient Details Tab */}
            <TabsContent value="patient-details" className="space-y-0 p-0">
              <div className="bg-blue-600 px-4 py-2">
                <h3 className="text-white font-semibold text-sm">PATIENT DETAILS</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {/* Patient Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Patient Name
              </label>
              <Input
                type="text"
                name="patientName"
                value={formData.patientName}
                onChange={handleChange}
                placeholder="Enter patient name"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender
              </label>
              <Select value={formData.gender} onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Relationship */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Relationship
              </label>
              <Select value={formData.relationship} onValueChange={(value) => setFormData(prev => ({ ...prev, relationship: value }))}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="-- Select --" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="self">Self</SelectItem>
                  <SelectItem value="spouse">Spouse</SelectItem>
                  <SelectItem value="child">Child</SelectItem>
                  <SelectItem value="parent">Parent</SelectItem>
                  <SelectItem value="sibling">Sibling</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date of Birth
              </label>
              <Input
                type="text"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                placeholder="dd/mm/yyyy"
              />
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Age
              </label>
              <Input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter age"
              />
            </div>

            {/* Patient Mobile No */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Patient Mobile No
              </label>
              <Input
                type="tel"
                name="patientMobileNo"
                value={formData.patientMobileNo}
                onChange={handleChange}
                placeholder="Enter mobile number"
              />
            </div>

            {/* Attending Relative Mobile */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Attending Relative Mobile
              </label>
              <Input
                type="tel"
                name="attendingRelativeMobile"
                value={formData.attendingRelativeMobile}
                onChange={handleChange}
                placeholder="Enter mobile number"
              />
            </div>

            {/* Policy No */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Policy No
              </label>
              <Input
                type="text"
                name="policyNo"
                value={formData.policyNo}
                onChange={handleChange}
                placeholder="Enter policy number"
              />
            </div>

            {/* Family Physician Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Family Physician Name
              </label>
              <Input
                type="text"
                name="familyPhysicianName"
                value={formData.familyPhysicianName}
                onChange={handleChange}
                placeholder="Enter physician name"
              />
            </div>

            {/* Physician Mobile */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Physician Mobile
              </label>
              <Input
                type="tel"
                name="physicianMobile"
                value={formData.physicianMobile}
                onChange={handleChange}
                placeholder="Enter mobile number"
              />
            </div>

            {/* Any Other Mediclaim/Health Insurance */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Any Other Mediclaim/Health Insurance
              </label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="mediclaim"
                    value="yes"
                    checked={formData.mediclaim === "yes"}
                    onChange={handleChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">Yes</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="mediclaim"
                    value="no"
                    checked={formData.mediclaim === "no"}
                    onChange={handleChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">No</span>
                </label>
              </div>
            </div>

            {/* Other Insurance Company Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Other Insurance Company Name (If yes)
              </label>
              <Input
                type="text"
                name="otherInsuranceCompany"
                value={formData.otherInsuranceCompany}
                onChange={handleChange}
                placeholder="Enter company name"
              />
            </div>

            {/* Other Policy No */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Other Policy No (If yes)
              </label>
              <Input
                type="text"
                name="otherPolicyNo"
                value={formData.otherPolicyNo}
                onChange={handleChange}
                placeholder="Enter policy number"
              />
            </div>

            {/* Provider Mobile */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Provider Mobile
              </label>
              <Input
                type="tel"
                name="providerMobile"
                value={formData.providerMobile}
                onChange={handleChange}
                placeholder="Enter mobile number"
              />
            </div>

            {/* Provider Mail ID */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Provider Mail ID
              </label>
              <Input
                type="email"
                name="providerMailId"
                value={formData.providerMailId}
                onChange={handleChange}
                placeholder="Enter email"
              />
            </div>
              </div>
            </TabsContent>

            {/* Hospitalization Details Tab */}
            <TabsContent value="hospitalization" className="space-y-0 p-0">
              <div className="bg-blue-600 px-4 py-2">
                <h3 className="text-white font-semibold text-sm">HOSPITALIZATION DETAILS</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                {/* Treating Doctor Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Treating Doctor Name</label>
                  <Input name="treatingDoctorName" value={formData.treatingDoctorName} onChange={handleChange} placeholder="Enter doctor name" />
                </div>

                {/* Doctor Mobile */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Doctor Mobile</label>
                  <Input type="tel" name="doctorMobile" value={formData.doctorMobile} onChange={handleChange} placeholder="Enter mobile number" />
                </div>

                {/* Probable Date of Admission */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Probable Date of Admission(dd/mm/yyyy)</label>
                  <Input name="probableDateOfAdmission" value={formData.probableDateOfAdmission} onChange={handleChange} placeholder="dd/mm/yyyy" />
                </div>

                {/* Class of Accommodation */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Class of Accommodation</label>
                  <Select value={formData.classOfAccommodation} onValueChange={(value) => setFormData(prev => ({ ...prev, classOfAccommodation: value }))}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="-- Select --" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="semi-private">Semi Private</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                      <SelectItem value="icu">ICU</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Estimated Days */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Days</label>
                  <Input type="number" name="estimatedDays" value={formData.estimatedDays} onChange={handleChange} placeholder="Enter number of days" />
                </div>

                {/* Date of First Consultation */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date of First Consultation</label>
                  <Input name="dateOfFirstConsultation" value={formData.dateOfFirstConsultation} onChange={handleChange} placeholder="dd/mm/yyyy" />
                </div>

                {/* Present Complaints */}
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Present Complaints</label>
                  <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 h-24" name="presentComplaints" value={formData.presentComplaints} onChange={handleChange} placeholder="Enter complaints" />
                </div>

                {/* Duration of Ailment */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Duration of Ailment</label>
                  <Select value={formData.durationOfAilment} onValueChange={(value) => setFormData(prev => ({ ...prev, durationOfAilment: value }))}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="days">Days</SelectItem>
                      <SelectItem value="weeks">Weeks</SelectItem>
                      <SelectItem value="months">Months</SelectItem>
                      <SelectItem value="years">Years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Past History of Ailment */}
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Past history of present ailment if any</label>
                  <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 h-24" name="pastHistoryOfAilment" value={formData.pastHistoryOfAilment} onChange={handleChange} placeholder="Enter history" />
                </div>

                {/* Clinical Findings - BP */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Clinical Findings - BP</label>
                  <Input name="clinicalFindingsBP" value={formData.clinicalFindingsBP} onChange={handleChange} placeholder="Enter BP" />
                </div>

                {/* Clinical Findings - Pulse Rate */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Clinical Findings - Pulse Rate</label>
                  <Input name="clinicalFindingsPulseRate" value={formData.clinicalFindingsPulseRate} onChange={handleChange} placeholder="Enter pulse rate" />
                </div>

                {/* Clinical Findings - Cardio Vascular */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Clinical Findings - Cardio Vascular System</label>
                  <Input name="clinicalFindingsCardiocVascular" value={formData.clinicalFindingsCardiocVascular} onChange={handleChange} placeholder="Enter findings" />
                </div>

                {/* Clinical Findings - Per Abdomen */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Clinical Findings - Per Abdomen</label>
                  <Input name="clinicalFindingsPerAbdomen" value={formData.clinicalFindingsPerAbdomen} onChange={handleChange} placeholder="Enter findings" />
                </div>

                {/* Clinical Findings - Temperature */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Clinical Findings - Temperature</label>
                  <Input name="clinicalFindingsTemperature" value={formData.clinicalFindingsTemperature || ""} onChange={handleChange} placeholder="Enter temperature" />
                </div>

                {/* Clinical Findings - Respiratory Rate */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Clinical Findings - Respiratory Rate</label>
                  <Input name="clinicalFindingsRespiratoryRate" value={formData.clinicalFindingsRespiratoryRate || ""} onChange={handleChange} placeholder="Enter respiratory rate" />
                </div>

                {/* Select Diagnosis */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Select Diagnosis(Please select "other" for manual entry)</label>
                  <Select value={formData.selectDiagnosis} onValueChange={(value) => setFormData(prev => ({ ...prev, selectDiagnosis: value }))}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="-- Select --" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="diabetes">Diabetes</SelectItem>
                      <SelectItem value="hypertension">Hypertension</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Provisional Diagnosis */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Provisional Diagnosis</label>
                  <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 h-24" name="provisionalDiagnosis" value={formData.provisionalDiagnosis} onChange={handleChange} placeholder="Enter provisional diagnosis" />
                </div>

                {/* Name of Surgery */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name of the surgery(Level3)(Please select "other" for manual entry)</label>
                  <Select value={formData.nameOfSurgery} onValueChange={(value) => setFormData(prev => ({ ...prev, nameOfSurgery: value }))}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="-- Select --" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="appendectomy">Appendectomy</SelectItem>
                      <SelectItem value="cholecystectomy">Cholecystectomy</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Investigations */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Investigations</label>
                  <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 h-24" name="investigations" value={formData.investigations} onChange={handleChange} placeholder="Enter investigations" />
                </div>

                {/* ICD 10 PCS Code 1 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ICD 10 PCS Code</label>
                  <Input name="icdPCSCode1" value={formData.icdPCSCode1} onChange={handleChange} placeholder="Enter code" />
                </div>

                {/* ICD 10 PCS Code 2 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ICD 10 Code</label>
                  <Input name="icdPCSCode2" value={formData.icdPCSCode2} onChange={handleChange} placeholder="Enter code" />
                </div>

                {/* Treatment Details */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Treatment Details(if medical)</label>
                  <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 h-24" name="treatmentDetails" value={formData.treatmentDetails} onChange={handleChange} placeholder="Enter treatment details" />
                </div>

                {/* Clinical Findings - Others */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Clinical Findings - Others</label>
                  <Input name="clinicalFindingsOthers" value={formData.clinicalFindingsOthers} onChange={handleChange} placeholder="Enter findings" />
                </div>

                {/* In Case of Accident - Is it RTA */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">In Case of Accident (Is it RTA)</label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="radio" name="inCaseOfAccidentIsItRTA" value="yes" checked={formData.inCaseOfAccidentIsItRTA === "yes"} onChange={handleChange} className="h-4 w-4" />
                      <span className="ml-2 text-sm">Yes</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="inCaseOfAccidentIsItRTA" value="no" checked={formData.inCaseOfAccidentIsItRTA === "no"} onChange={handleChange} className="h-4 w-4" />
                      <span className="ml-2 text-sm">No</span>
                    </label>
                  </div>
                </div>

                {/* How Did Injury Occur */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">How Did Injury Occur</label>
                  <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 h-20" name="howDidInjuryOccur" value={formData.howDidInjuryOccur} onChange={handleChange} placeholder="Enter details" />
                </div>

                {/* Date of Injury */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date of Injury (dd/mm/yyyy)</label>
                  <Input name="dateOfInjury" value={formData.dateOfInjury} onChange={handleChange} placeholder="dd/mm/yyyy" />
                </div>

                {/* Reported To Police */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Reported To Police</label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="radio" name="reportedToPolice" value="yes" checked={formData.reportedToPolice === "yes"} onChange={handleChange} className="h-4 w-4" />
                      <span className="ml-2 text-sm">Yes</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="reportedToPolice" value="no" checked={formData.reportedToPolice === "no"} onChange={handleChange} className="h-4 w-4" />
                      <span className="ml-2 text-sm">No</span>
                    </label>
                  </div>
                </div>

                {/* FIR No */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">FIR NO</label>
                  <Input name="fIRNo" value={formData.fIRNo} onChange={handleChange} placeholder="Enter FIR number" />
                </div>

                {/* Test Conducted */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Test Conducted to Establish this</label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="radio" name="testConductedToEstablishThis" value="yes" checked={formData.testConductedToEstablishThis === "yes"} onChange={handleChange} className="h-4 w-4" />
                      <span className="ml-2 text-sm">Yes</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="testConductedToEstablishThis" value="no" checked={formData.testConductedToEstablishThis === "no"} onChange={handleChange} className="h-4 w-4" />
                      <span className="ml-2 text-sm">No</span>
                    </label>
                  </div>
                </div>

                {/* Proposed Line of Treatment */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Proposed Line of Treatment</label>
                  <Select value={formData.proposedLineOfTreatment} onValueChange={(value) => setFormData(prev => ({ ...prev, proposedLineOfTreatment: value }))}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="-- Select --" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="medical">Medical</SelectItem>
                      <SelectItem value="surgical">Surgical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Route of Administration */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Route of Administration</label>
                  <Select value={formData.routeOfAdministration} onValueChange={(value) => setFormData(prev => ({ ...prev, routeOfAdministration: value }))}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="--Select--" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="oral">Oral</SelectItem>
                      <SelectItem value="injection">Injection</SelectItem>
                      <SelectItem value="iv">IV</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Admission Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Admission Type</label>
                  <Select value={formData.admissionType} onValueChange={(value) => setFormData(prev => ({ ...prev, admissionType: value }))}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Planned" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="planned">Planned</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Injury/Disease Caused due to */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Injury/Disease Caused due to substance abuse / alcohol consumption</label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="radio" name="injuryDiseaseSubstanceAbuse" value="yes" checked={formData.injuryDiseaseSubstanceAbuse === "yes"} onChange={handleChange} className="h-4 w-4" />
                      <span className="ml-2 text-sm">Yes</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="injuryDiseaseSubstanceAbuse" value="no" checked={formData.injuryDiseaseSubstanceAbuse === "no"} onChange={handleChange} className="h-4 w-4" />
                      <span className="ml-2 text-sm">No</span>
                    </label>
                  </div>
                </div>

                {/* In Case of Maternity */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">In Case of Maternity</label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="checkbox" name="inCaseOfMaternity" checked={formData.inCaseOfMaternity === "yes"} onChange={(e) => setFormData(prev => ({ ...prev, inCaseOfMaternity: e.target.checked ? "yes" : "no" }))} className="h-4 w-4" />
                      <span className="ml-2 text-sm">Check if applicable</span>
                    </label>
                  </div>
                </div>

                {/* LMP Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">LMP(dd/mm/yyyy)</label>
                  <Input name="lmpDate" value={formData.lmpDate} onChange={handleChange} placeholder="dd/mm/yyyy" />
                </div>

                {/* Date of Delivery */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date of Delivery(dd/mm/yyyy)</label>
                  <Input name="dateOfDelivery" value={formData.dateOfDelivery} onChange={handleChange} placeholder="dd/mm/yyyy" />
                </div>
              </div>
            </TabsContent>

            {/* Past History & Billing Tab */}
            <TabsContent value="past-history" className="space-y-0 p-0">
              {/* Past History Section */}
              <div className="border-t border-b border-gray-300">
                <div className="bg-blue-600 px-4 py-2">
                  <h3 className="text-white font-semibold text-sm">PAST HISTORY</h3>
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Column 1 */}
                    <div className="space-y-4">
                      {[
                        { label: "Hypertension", name: "hypertension", days: "hypertensionDays" },
                        { label: "COPD/Br Asthma", name: "corpdAsthma", days: "corpdAsthmaDays" },
                        { label: "Drug abuse", name: "drugAbuse", days: "drugAbuseDays" },
                        { label: "Tobacco Chewing", name: "tobaccoChewinG", days: "tobaccoChewinGDays" },
                        { label: "Osteoarthritis", name: "osteoarthritis", days: "osteoarthritisDays" },
                      ].map((field) => (
                        <div key={field.name} className="space-y-2">
                          <label className="block text-sm font-medium text-gray-700">{field.label}</label>
                          <div className="flex gap-2">
                            <Input type="text" name={field.name} value={formData[field.name as keyof typeof formData] || ""} onChange={handleChange} className="flex-1" />
                            <Select value={formData[field.days as keyof typeof formData] as string} onValueChange={(value) => setFormData(prev => ({ ...prev, [field.days]: value }))}>
                              <SelectTrigger className="w-24">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Days">Days</SelectItem>
                                <SelectItem value="Months">Months</SelectItem>
                                <SelectItem value="Years">Years</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Column 2 */}
                    <div className="space-y-4">
                      {[
                        { label: "Diabetes Mellitus", name: "diabetesMellitus", days: "diabetesMellitusDays" },
                        { label: "Cancer", name: "cancer", days: "cancerDays" },
                        { label: "HIV or STD Related", name: "hivStdRelated", days: "hivStdRelatedDays" },
                        { label: "Ghudia Chewing", name: "ghudiaChewing", days: "ghudiaChewingDays" },
                      ].map((field) => (
                        <div key={field.name} className="space-y-2">
                          <label className="block text-sm font-medium text-gray-700">{field.label}</label>
                          <div className="flex gap-2">
                            <Input type="text" name={field.name} value={formData[field.name as keyof typeof formData] || ""} onChange={handleChange} className="flex-1" />
                            <Select value={formData[field.days as keyof typeof formData] as string} onValueChange={(value) => setFormData(prev => ({ ...prev, [field.days]: value }))}>
                              <SelectTrigger className="w-24">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Days">Days</SelectItem>
                                <SelectItem value="Months">Months</SelectItem>
                                <SelectItem value="Years">Years</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      ))}
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Any Other Disease(If Yes, give details)</label>
                        <div className="flex gap-2">
                          <Input type="text" name="anyOtherDiseaseType" value={formData.anyOtherDiseaseType} onChange={handleChange} className="flex-1" />
                          <Select value={formData.anyOtherDiseaseSelect} onValueChange={(value) => setFormData(prev => ({ ...prev, anyOtherDiseaseSelect: value }))}>
                            <SelectTrigger className="w-24">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Select">Select</SelectItem>
                              <SelectItem value="Yes">Yes</SelectItem>
                              <SelectItem value="No">No</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Column 3 */}
                    <div className="space-y-4">
                      {[
                        { label: "Ischemic Heart Disease", name: "ischemicHeartDisease", days: "ischemicHeartDiseaseDays" },
                        { label: "Alcoholism", name: "alcoholism", days: "alcoholismDays" },
                        { label: "Smoking", name: "smoking", days: "smokingDays" },
                        { label: "HyperLipidemias", name: "hyperlipidemias", days: "hyperlipidemasDays" },
                      ].map((field) => (
                        <div key={field.name} className="space-y-2">
                          <label className="block text-sm font-medium text-gray-700">{field.label}</label>
                          <div className="flex gap-2">
                            <Input type="text" name={field.name} value={formData[field.name as keyof typeof formData] || ""} onChange={handleChange} className="flex-1" />
                            <Select value={formData[field.days as keyof typeof formData] as string} onValueChange={(value) => setFormData(prev => ({ ...prev, [field.days]: value }))}>
                              <SelectTrigger className="w-24">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Days">Days</SelectItem>
                                <SelectItem value="Months">Months</SelectItem>
                                <SelectItem value="Years">Years</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      ))}
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Others(If Yes, give details here)</label>
                        <Input type="text" name="othersHistory" value={formData.othersHistory} onChange={handleChange} placeholder="" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Billing Information Section */}
              <div className="border-t border-b border-gray-300">
                <div className="bg-blue-600 px-4 py-2">
                  <h3 className="text-white font-semibold text-sm">BILLING INFORMATION</h3>
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Per Day Room Rent + Nursing & Service Charge + Patient Diet</label>
                        <Input type="number" name="perDayRoomRent" value={formData.perDayRoomRent} onChange={handleChange} placeholder="Enter amount" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Consultation Charges</label>
                        <Input type="number" name="consultationCharges" value={formData.consultationCharges} onChange={handleChange} placeholder="Enter amount" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Professional fee Surgeon + Asst Surgeon fee + Anesthetist Fees</label>
                        <Input type="number" name="professionalFeeSurgeon" value={formData.professionalFeeSurgeon} onChange={handleChange} placeholder="Enter amount" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Total Estimated Cost</label>
                        <Input type="number" name="totalEstimatedCost" value={formData.totalEstimatedCost} onChange={handleChange} placeholder="Enter amount" />
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Perday ICU Charges</label>
                        <Input type="number" name="perDayIcuCharges" value={formData.perDayIcuCharges} onChange={handleChange} placeholder="Enter amount" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Medicines + Consumables Other hospital Expenses if any</label>
                        <Input type="number" name="medicinesConsumables" value={formData.medicinesConsumables} onChange={handleChange} placeholder="Enter amount" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">OT Charges</label>
                        <Input type="number" name="otCharges" value={formData.otCharges} onChange={handleChange} placeholder="Enter amount" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Cost of Implants (if applicable please specify)</label>
                        <Input type="text" name="costOfImplants" value={formData.costOfImplants} onChange={handleChange} placeholder="Enter details" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">All inclusive package charges if any applicable</label>
                        <Input type="number" name="allInclusivePackageCharges" value={formData.allInclusivePackageCharges} onChange={handleChange} placeholder="Enter amount" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Investigations Charge</label>
                        <Input type="number" name="investigationCharges" value={formData.investigationCharges} onChange={handleChange} placeholder="Enter amount" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Add Documents Tab */}
            <TabsContent value="documents" className="space-y-0 p-0">
              <div className="bg-blue-600 px-4 py-2">
                <h3 className="text-white font-semibold text-sm">ADD DOCUMENTS</h3>
              </div>
              <div className="p-4 space-y-6">
                {/* Duly filled preauth form */}
                <div className="border-b pb-4">
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Duly filled preauth form <span className="text-red-600">*</span>
                  </label>
                  <div className="flex items-center gap-4">
                    <input type="file" className="block text-sm text-gray-500 file:mr-4 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-purple-700 file:text-white hover:file:bg-purple-800" />
                    <span className="text-red-600 text-sm">total size should be 1 MB</span>
                    <Button type="button" className="bg-blue-500 hover:bg-blue-600 text-white px-6">Upload</Button>
                  </div>
                </div>

                {/* Patient ID proof */}
                <div className="border-b pb-4">
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Patient ID proof <span className="text-red-600">*</span>
                  </label>
                  <div className="flex items-center gap-4">
                    <input type="file" className="block text-sm text-gray-500 file:mr-4 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-purple-700 file:text-white hover:file:bg-purple-800" />
                    <span className="text-red-600 text-sm">total size should be 1 MB</span>
                    <Button type="button" className="bg-blue-500 hover:bg-blue-600 text-white px-6">Upload</Button>
                  </div>
                </div>

                {/* Investigation Reports */}
                <div className="border-b pb-4">
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Please upload Investigation Reports: USG<span className="text-red-600">*</span>
                    <span className="text-red-600 text-xs block">(Upload clinical justification letter if investigations are not done)</span>
                  </label>
                  <div className="flex items-center gap-4">
                    <input type="file" className="block text-sm text-gray-500 file:mr-4 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-purple-700 file:text-white hover:file:bg-purple-800" />
                    <span className="text-red-600 text-sm">total size should be 1 MB</span>
                    <Button type="button" className="bg-blue-500 hover:bg-blue-600 text-white px-6">Upload</Button>
                  </div>
                </div>

                {/* Consultation papers */}
                <div className="border-b pb-4">
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Consultation papers/ Emergency room notes (Optional)
                  </label>
                  <div className="flex items-center gap-4">
                    <input type="file" className="block text-sm text-gray-500 file:mr-4 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-purple-700 file:text-white hover:file:bg-purple-800" />
                    <span className="text-red-600 text-sm">total size should be 1 MB</span>
                    <Button type="button" className="bg-blue-500 hover:bg-blue-600 text-white px-6">Upload</Button>
                  </div>
                </div>

                {/* Investigation reports supporting diagnosis */}
                <div className="border-b pb-4">
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Investigation reports to supporting the diagnosis (Optional)
                  </label>
                  <div className="flex items-center gap-4">
                    <input type="file" className="block text-sm text-gray-500 file:mr-4 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-purple-700 file:text-white hover:file:bg-purple-800" />
                    <span className="text-red-600 text-sm">total size should be 1 MB</span>
                    <Button type="button" className="bg-blue-500 hover:bg-blue-600 text-white px-6">Upload</Button>
                  </div>
                </div>

                {/* Aadhar card and PAN card */}
                <div className="border-b pb-4">
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Aadhar card and PAN card of the main member if estimation amount is over and above 1lakh (Optional)
                  </label>
                  <div className="flex items-center gap-4">
                    <input type="file" className="block text-sm text-gray-500 file:mr-4 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-purple-700 file:text-white hover:file:bg-purple-800" />
                    <span className="text-red-600 text-sm">total size should be 1 MB</span>
                    <Button type="button" className="bg-blue-500 hover:bg-blue-600 text-white px-6">Upload</Button>
                  </div>
                </div>

                {/* No files uploaded message */}
                <div className="text-center py-4">
                  <span className="text-gray-600 text-sm px-4 py-2 border border-gray-400 rounded inline-block">No files uploaded</span>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 p-6 border-t border-gray-300 bg-white">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                const tabs = ["patient-details", "hospitalization", "past-history", "documents"];
                const currentIndex = tabs.indexOf(currentTab);
                if (currentIndex > 0) setCurrentTab(tabs[currentIndex - 1]);
              }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8"
            >
              Back
            </Button>
            <Button
              type={currentTab === "documents" ? "submit" : "button"}
              onClick={() => {
                if (currentTab !== "documents") {
                  const tabs = ["patient-details", "hospitalization", "past-history", "documents"];
                  const currentIndex = tabs.indexOf(currentTab);
                  if (currentIndex < tabs.length - 1) setCurrentTab(tabs[currentIndex + 1]);
                }
              }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8"
            >
              {currentTab === "documents" ? "Submit" : "Next"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
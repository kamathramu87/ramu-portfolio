export interface CertificationGroup {
  issuer: string;
  names: string[];
}

export const certificationGroups: CertificationGroup[] = [
  { issuer: 'Microsoft', names: ['Azure Administrator', 'Azure Data Engineer', 'Azure DevOps Engineer Expert'] },
  { issuer: 'AWS', names: ['Big Data Specialty', 'Solutions Architect', 'Cloud Practitioner'] },
  { issuer: 'Google', names: ['Professional Data Engineer'] },
  { issuer: 'Databricks', names: ['Spark 3.0 Developer'] },
  { issuer: 'Scrum.org', names: ['Professional Scrum Master'] },
  { issuer: 'Oracle', names: ['11g Specialist'] },
  { issuer: 'Teradata', names: ['TD14 Professional'] },
];

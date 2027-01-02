export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: '1',
    company: 'ABN AMRO',
    role: 'Senior Data Platform Engineer',
    period: '2023 to today',
    highlights: [
      'Designed the Databricks lakehouse on Azure for the bank’s next Data & AI platform',
      'Set up Unity Catalog for governance across the bank',
      'Built the Airflow orchestration framework on Kubernetes',
      'Works on FinOps to cut cloud use and cost',
    ],
  },
  {
    id: '2',
    company: 'NN Investment Partners',
    role: 'Freelance Senior Data Platform Engineer',
    period: '2022 to 2023',
    highlights: [
      'Built the full application stack on AWS',
      'Created the engine that loads historical data',
      'Used a Neptune graph database for reference data',
      'Automated infrastructure with AWS CDK in TypeScript',
    ],
  },
  {
    id: '3',
    company: 'ABN AMRO',
    role: 'Senior Data Engineer',
    period: '2020 to 2022',
    highlights: [
      'Designed the pipeline architecture for the Domain Data Store',
      'Built a Data Quality Framework to monitor and report issues',
      'Wrote a command line tool that generates ETL configuration',
      'Tuned Databricks usage for cost and performance',
    ],
  },
  {
    id: '4',
    company: 'Datlinq',
    role: 'Senior Data Engineer',
    period: '2019 to 2020',
    highlights: [
      'Led the move from GCP to AWS and cut infrastructure cost by 30%',
      'Ran Airflow in containers on Kubernetes',
      'Built real-time streaming for product analytics',
    ],
  },
  {
    id: '5',
    company: 'Aegon',
    role: 'Senior Data Engineer',
    period: '2019',
    highlights: [
      'Built AWS Glue pipelines into the finance publication layer',
      'Set up the data lake for financial sources',
      'Automated delivery with CloudFormation and Ansible',
    ],
  },
  {
    id: '6',
    company: 'Accenture',
    role: 'Digital Data Engineer',
    period: '2009 to 2018',
    highlights: [
      'Built a data lake on HDFS from modem logs, call records and web logs',
      'Designed the semantic layer that opened it to downstream applications',
      'Created reusable, portable ETL and integrated data warehouse solutions',
    ],
  },
];

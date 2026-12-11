import type { TeamGroup, TeamMember } from './types';

export const TEAM_INTRO =
  'Our team pairs senior evaluation experience with strong field and data skills. We work from two offices, in Islamabad and Nairobi, backed by a wider network of sector experts and trained field teams.';

export const ASSOCIATE_NETWORK =
  'Beyond our core staff, we draw on senior sector experts, gender specialists, statisticians and trained enumerators across Pakistan and East Africa. This lets us put the right people on every study.';

export const TEAM_GROUP_TITLES: Record<TeamGroup, string> = {
  leadership: 'Leadership',
  pakistan: 'Pakistan: Core Team',
  kenya: 'Kenya Team',
};

export const TEAM: TeamMember[] = [
  {
    group: 'leadership',
    name: 'Imtiaz Ayub',
    role: 'Founder and CEO',
    bio: 'Imtiaz Ayub is an economist and senior research, evaluation and development specialist with more than 23 years of experience leading complex research, programme evaluations and evidence-based policy assessments. He has contributed to over 50 evaluation and research assignments for international development partners including FCDO, USAID, the European Union, the World Bank, Global Affairs Canada, UNICEF and UNHCR. His core expertise is in evaluation design, impact assessment and applied econometric analysis, with a focus on quasi-experimental methods, mixed-methods research, propensity score matching and difference-in-differences estimation. He has a strong track record of turning complex data and research findings into evidence that shapes policy, improves programme effectiveness and guides development decisions. His work spans Pakistan, Kenya, Ethiopia, Zimbabwe, Sri Lanka, Nepal and the United Kingdom, across a wide range of development sectors and institutional settings. He is also an Oracle Certified Professional (OCP).',
    education: 'M.Sc. (Hons) Economics, Agricultural University Peshawar',
  },
  {
    group: 'pakistan',
    name: 'Saima Qadeer',
    role: 'Gender, Protection and Livelihoods Specialist',
    bio: 'Saima has over 20 years of experience leading rights-based programmes for young people, women and communities. Her work covers gender-based violence prevention, child justice, education and community protection, with partners such as UNICEF, USAID, UNESCO, Plan Pakistan and the ILO. She currently supports UNICEF in strengthening government social welfare systems.',
    education: 'Master’s in Sociology, University of Peshawar',
  },
  {
    group: 'pakistan',
    name: 'Muhammad Niaz',
    role: 'M&E Specialist and Qualitative Data Analyst',
    bio: 'Niaz has 15 years of experience on projects funded by USAID, DFID (now FCDO), the World Bank and the governments of Punjab and Khyber Pakhtunkhwa. He builds logframes and indicators, runs baseline surveys and leads qualitative research. Recent work includes nutrition and dietary practice studies in Sindh for IRC and CARE. He works in English, Urdu and Pashto.',
    education: 'M.A. Anthropology, University of Peshawar',
  },
  {
    group: 'pakistan',
    name: 'Aisha Memon',
    role: 'Qualitative Research and Field Coordination Lead',
    bio: 'Aisha has over 17 years of experience in health, nutrition and WASH programmes with international NGOs and government departments. She leads focus groups and key informant interviews and coordinates field teams. She is a master trainer in community management of acute malnutrition (CMAM) and infant and young child feeding (IYCF).',
    education: 'M.Phil. Physiology, University of Sindh',
  },
  {
    group: 'pakistan',
    name: 'Dr. Tariq Mahmood',
    role: 'TVET and Education Expert',
    bio: 'Tariq is a senior specialist in technical and vocational education and training (TVET). He evaluated year three of the EU-funded TVET Sector Support Programme and helped design the EU’s 2022 to 2026 TVET programme for Pakistan. He has advised GIZ on skills standards, written the TVET chapter of the AJ&K Education Policy, and served as an international faculty consultant with the Colombo Plan Staff College.',
    education: 'Doctor of Science, Pukyong National University, Korea; MA, King’s College London',
  },
  {
    group: 'pakistan',
    name: 'Abdul Hamid Khan',
    role: 'Quality Assurance Specialist',
    bio: 'Abdul Hamid has over 25 years of experience in programme management, M&E and quality assurance across USAID and FCDO-funded projects, the UN system and NGOs. Recent work includes evaluations for UNIDO and UNDP, a process evaluation of BISP for the World Bank, and M&E for an EU-funded water project in Balochistan. He is strong in data quality assessments and database management.',
    education: 'Master’s in Economics, University of Peshawar',
  },
  {
    group: 'pakistan',
    name: 'Fazal Karim Khan',
    role: 'Livelihoods and MEL Specialist',
    bio: 'Fazal has more than 18 years of experience in project design, management and M&E across livelihoods, education, governance, WASH and humanitarian response, including in Balochistan and the merged districts. He was a key expert on third-party monitoring of USAID’s FATA programmes and the EU BRACE programme, and has managed 328 grant projects with 197 partners.',
    education: 'MA Political Science; MA English Literature',
  },
  {
    group: 'pakistan',
    name: 'Muhammad Saeed Khan',
    role: 'Governance and Gender Expert',
    bio: 'Saeed has over 17 years of experience in governance and gender reform. On FCDO’s Sub-National Governance programme (SNG-II), run by Oxford Policy Management, he leads work on accountability, inclusion and transparency, including gender budget tagging in Khyber Pakhtunkhwa. A former officer of the Central Superior Services, he has worked on UNDP, USAID and FCDO projects.',
  },
  {
    group: 'pakistan',
    name: 'Masroor Ahmad Hussain',
    role: 'Climate, Humanitarian and Livelihoods Expert',
    bio: 'Masroor has over 23 years of experience leading livelihoods, agriculture, WASH, protection and community infrastructure programmes in Khyber Pakhtunkhwa. He specialises in climate adaptation, disaster risk reduction and anticipatory action. As Programmes Manager at the Environmental Protection Society in Swat, he oversees projects funded by PPAF, FAO, USAID and others.',
  },
  {
    group: 'pakistan',
    name: 'Abubaker Siddique',
    role: 'Food Security and Livelihoods Specialist',
    bio: 'Abubaker has 15 years of experience designing and managing development and emergency programmes, including food security, cash transfers and community-driven development. He has worked with WFP, Merlin, HUJRA and HERO, and has managed a portfolio of over USD 7 million.',
    education: 'Master of Public Administration',
  },
  {
    group: 'pakistan',
    name: 'Fazli Subhan',
    role: 'MEAL Specialist',
    bio: 'Fazli works in monitoring, evaluation, accountability and learning (MEAL) for food security and nutrition programmes, with roles at Welthungerhilfe and IRC. He builds MEAL plans, data collection tools and community feedback systems, and supports partners on quality and accountability.',
    education: 'MS Rural Development, University of Agriculture Peshawar; postgraduate training in development studies, University of Manchester',
  },
  {
    group: 'pakistan',
    name: 'Muhammad Tariq',
    role: 'Field Research and Survey Specialist',
    bio: 'Muhammad Tariq brings hands-on field experience from major national surveys, including the Pakistan Demographic and Health Survey and the Pakistan Household Tracking Survey. He has trained supervisors and enumerators for the BISP National Socio-Economic Registry and worked as an Area Field Officer.',
    education: 'MS Chemical Engineering and Technology, Beijing University of Chemical Technology',
  },
  {
    group: 'pakistan',
    name: 'Mohammad Eisa',
    role: 'IT Administrator',
    bio: 'Eisa is a software and AI engineer based in Berlin, Germany, with more than four years of experience building full-stack applications in C#/.NET and Python for companies in Pakistan and Germany. He currently works on .NET healthcare software that connects around 200 medical facilities to Germany’s national telematics infrastructure, where reliability, data protection and clean architecture are everyday requirements. He has shipped several LLM-based features to production and builds AI products such as DocuMind AI, a multi-tenant retrieval-augmented generation (RAG) platform for company documents. His skills span ASP.NET Core, FastAPI, PostgreSQL, React, Next.js and TypeScript, AI and LLM integration with OpenAI, Claude and Gemini models, and automated testing, CI/CD, Docker, Azure and AWS. A background in geology taught him to work methodically with complex data.',
    education: 'B.S. and M.S. Geology; M.Sc. Software Engineering, Hochschule Heilbronn, Germany',
  },
  {
    group: 'kenya',
    name: 'Dr. Shiphrah Kuria Ndiritu',
    role: 'Public Health and Evaluation Expert',
    bio: 'Shiphrah is a medical doctor and public health specialist. At Amref Health Africa she manages multi-country reproductive, maternal and child health programmes, and she previously headed the Reproductive Health Division at Kenya’s Ministry of Public Health and Sanitation. She has evaluated Global Affairs Canada projects in Kenya and led studies for GAC and FCDO, across seven African countries.',
    education: 'DrPH, Walden University; MPH, University of Nairobi; M.Med. Obstetrics and Gynaecology',
  },
  {
    group: 'kenya',
    name: 'Samuel Njuguna',
    role: 'Research, M&E and Labour Market Specialist',
    bio: 'Samuel has over 6 years of experience leading baseline, endline and impact evaluations, tracer studies and labour market research in Kenya, Uganda, Tanzania and Zanzibar. He runs fieldwork from start to finish, from enumerator training to digital data collection with KoboToolbox, SurveyCTO and ODK. His clients include Mastercard Foundation and Global Affairs Canada-funded programmes.',
    education: 'MSc Information Technology and BSc Business IT (First Class), JKUAT',
  },
  {
    group: 'kenya',
    name: 'Dennis Muchiri',
    role: 'Youth Employment and Skills Specialist',
    bio: 'Dennis has around a decade of experience leading youth skills and employment programmes with the CAP Youth Empowerment Institute in Kenya and Somalia. He now leads CAP YEI’s role in the Youth Futures policy research project with AFIDEP, across eight African countries, including training young people in participatory action research.',
    education: 'MBA, Unicaf University',
  },
  {
    group: 'kenya',
    name: 'Kula Roba Wako',
    role: 'Gender, Justice and Health Systems Expert',
    bio: 'Kula has more than a decade of experience leading programmes on primary health care, WASH, access to justice, gender equality and child protection in Kenya. Through the 160 Girls Project, Kula helped raise access to justice for child survivors of sexual violence from 0% in 2012 to 81% in 2023. Fluent in English, Swahili, Borana and Oromo.',
    education: 'LL.B, Catholic University of Eastern Africa; MSc Project Management, JKUAT',
  },
  {
    group: 'kenya',
    name: 'Angela Mwangi',
    role: 'Research and Communications Consultant',
    bio: 'Angela has over 7 years of experience in evaluation, research and strategic communication. Since 2017 she has worked as an evaluator with Life in Motion Consultants, designing tools, analysing data and writing reports. She also supported a GIZ team assessing an East African digital trade project.',
    education: 'B.Ed., University of Nairobi; Diploma in Public Relations',
  },
];

export const teamFor = (group: TeamGroup) => TEAM.filter((m) => m.group === group);

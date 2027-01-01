export interface Project { title: string; tag: string; desc: string; gradient: string; }
export const projects: Project[] = [
  { title:'Audi HMI', tag:'Cluster & IVI Validation', desc:'HUD, telltales, warnings, gauges and ADAS features with CANoe/CAPL, ODIS and KPM.', gradient:'linear-gradient(160deg,#1e3a5f,#0b1220)' },
  { title:'MALM / CALM', tag:'Ambient Light • Hella & Forvia', desc:'Embedded C unit testing & static analysis — Tessy, Polyspace, Jira.', gradient:'linear-gradient(160deg,#5c1229,#16060d)' },
  { title:'OSH', tag:'Outside Door Handle • Lucid', desc:'Body electronics module validation with the common embedded testing role.', gradient:'linear-gradient(160deg,#134e4a,#04201d)' },
  { title:'LCPI', tag:'RGBW Light • Ford', desc:'Lighting project validation — Tessy, Polyspace, Confluence, SVN.', gradient:'linear-gradient(160deg,#4a2c14,#1a0f05)' },
  { title:'BLV', tag:'Battery Management • BMW', desc:'BMS project testing and static analysis.', gradient:'linear-gradient(160deg,#312e81,#0f0d2e)' },
  { title:'Python', tag:'Learning in Public', desc:'Module-wise practice, Hinglish interview notes and automation on GitHub.', gradient:'linear-gradient(160deg,#14532d,#04150a)' },
];
export const skills: string[] = ['CANoe','CAPL','CANEasy','ODIS','EsoTrace','Simui','KPM','ASPICE','Tessy','Polyspace','Jira','Embedded C','Python','CAN / LIN / UDS','AUTOSAR','V-Model / Agile'];

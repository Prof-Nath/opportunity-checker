import {learningPartner} from './config';
import type {Opportunity} from './domain';

/** Only explicit published skills/tags select a verified NathLab route. */
export function learningPathForOpportunity(o:Opportunity){
  if(o.sample)return null;
  const terms=[...o.skills,...(o.tags||[])].join(' ').toLowerCase();
  const choices:[RegExp,string,string][]=[
    [/cybersecurity|cyber security/, 'Cybersecurity',learningPartner.pathways.cybersecurity],
    [/\bpython\b/, 'Python',learningPartner.pathways.python],
    [/\bweb development\b|\bweb design\b/, 'Web development',learningPartner.pathways.web],
    [/\bartificial intelligence\b|\bmachine learning\b|\bai\b/, 'AI',learningPartner.pathways.ai],
    [/\bui\/ux\b|\buser experience\b/, 'UI/UX design',learningPartner.pathways.design],
  ];
  const found=choices.find(([pattern])=>pattern.test(terms));
  return found?{skill:found[1],url:found[2]}:null;
}

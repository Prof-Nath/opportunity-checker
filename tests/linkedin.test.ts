import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeLinkedInProfileUrl} from '../lib/linkedin';
import {profileSchema} from '../lib/validation';

test('optional LinkedIn URL is canonicalized and can be removed without affecting other profile facts',()=>{
 const saved=profileSchema.parse({education:'Undergraduate',linkedinUrl:' https://linkedin.com/in/Student-123/ '});
 assert.equal(saved.linkedinUrl,'https://www.linkedin.com/in/Student-123/');
 assert.equal(saved.education,'Undergraduate');
 assert.equal(profileSchema.parse({...saved,linkedinUrl:''}).linkedinUrl,'');
 assert.equal(profileSchema.parse({education:'Undergraduate'}).linkedinUrl,undefined);
});

test('only public LinkedIn member profile paths are accepted',()=>{
 for(const value of ['http://linkedin.com/in/student','https://linkedin.com.evil.example/in/student','https://www.linkedin.com/company/example','https://www.linkedin.com/in/student?trk=private','https://www.linkedin.com/in/student#part','https://user:pass@linkedin.com/in/student','https://linkedin.com:444/in/student','https://www.linkedin.com/in/%2e%2e/','javascript:alert(1)']){
  assert.equal(normalizeLinkedInProfileUrl(value),null,value);
  assert.equal(profileSchema.safeParse({linkedinUrl:value}).success,false,value);
 }
});

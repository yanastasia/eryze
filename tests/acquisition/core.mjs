import {test} from 'node:test'; import assert from 'node:assert/strict';
import {validateInquiry} from '/private/tmp/eryze-acquisition-tests/lib/acquisition/validation.js';
import {sanitizeAttribution,withAttribution} from '/private/tmp/eryze-acquisition-tests/lib/acquisition/attribution.js';
import {HttpLeadSink,createEnvelope} from '/private/tmp/eryze-acquisition-tests/lib/acquisition/intake.js';
import {handleInquiry} from '/private/tmp/eryze-acquisition-tests/lib/acquisition/handler.js';
import {registry,canViewProfile,publishedPaths} from '/private/tmp/eryze-acquisition-tests/content/icp/registry.js';
const valid=()=>({company:'Synthetic Studio',name:'Test Person',email:'test@example.invalid',message:'Synthetic integration test only.',contactMethod:'email',locale:'bg',pagePath:'/bg/automation',icpId:'automation',offer:'inquiry',consent:'necessary',attribution:{utm_source:'test'},idempotencyKey:crypto.randomUUID(),startedAt:Date.now()-5000});
test('eight bilingual profiles and production draft exclusion',()=>{assert.equal(registry.length,8);for(const p of registry) for(const l of ['en','bg']){assert.ok(p.copy[l].title);assert.ok(p.copy[l].faq.length>=4)} const previous=process.env.NODE_ENV;process.env.NODE_ENV='production';assert.equal(registry.filter(canViewProfile).length,4);process.env.NODE_ENV=previous;assert.equal(publishedPaths().length,8)});
test('attribution allowlist and safe internal propagation',()=>{assert.deepEqual(sanitizeAttribution({utm_source:'search',utm_term:'a@b.com',gclid:'secret',email:'private'}),{utm_source:'search'});assert.equal(withAttribution('/bg/contact?icp=automation',{utm_source:'search'}),'/bg/contact?icp=automation&utm_source=search');assert.equal(withAttribution('//outside.example',{}),'//outside.example')});
test('validation, normalization, consent, callback and spam',()=>{const v=validateInquiry(valid());assert.ok(v.ok);assert.deepEqual(v.value.attribution,{});assert.ok(!validateInquiry({...valid(),fax:'bot'}).ok);assert.ok(!validateInquiry({...valid(),startedAt:Date.now()}).ok);assert.ok(!validateInquiry({...valid(),contactMethod:'callback'}).ok);assert.ok(validateInquiry({...valid(),contactMethod:'callback',phone:'+359 888 000 000'}).ok);assert.ok(!validateInquiry({...valid(),pagePath:'/invalid'}).ok)});
test('durable receiver acceptance, retry dedupe and refusal to fake success',async()=>{const store=new Map();const request=async(url,init)=>{const e=JSON.parse(init.body);const old=store.get(e.dedupeKey);if(old&&old.payloadHash!==e.payloadHash)return new Response('',{status:409});const leadId=old?.leadId??e.leadId;store.set(e.dedupeKey,{...e,leadId});return Response.json({accepted:true,durable:true,leadId,dedupeKey:e.dedupeKey,duplicate:Boolean(old)})};const sink=new HttpLeadSink('https://intake.example.invalid','synthetic-token',request);const parsed=validateInquiry(valid());const e=await createEnvelope(parsed.value);assert.equal((await sink.accept(e)).duplicate,false);assert.equal((await sink.accept({...e,leadId:crypto.randomUUID()})).leadId,e.leadId);await assert.rejects(()=>sink.accept({...e,payloadHash:'changed'}));const bad=new HttpLeadSink('https://intake.example.invalid','synthetic',async()=>Response.json({accepted:true}));await assert.rejects(()=>bad.accept(e));});
test('HTTP origin, bounded body, missing config, durable callback and failure',async()=>{const req=(body,origin='https://eryze.com')=>new Request('https://eryze.com/api/inquiries',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(body)});assert.equal((await handleInquiry(req(valid(),'https://evil.invalid'))).status,403);assert.equal((await handleInquiry(req({message:'x'.repeat(20000)}))).status,413);assert.equal((await handleInquiry(req(valid()))).status,503);const sink={accept:async e=>({accepted:true,durable:true,leadId:e.leadId,dedupeKey:e.dedupeKey,duplicate:false})};const response=await handleInquiry(req({...valid(),contactMethod:'callback',phone:'+359888000000'}),()=>sink);assert.equal(response.status,201);assert.equal((await response.json()).type,'callback_requested');assert.equal((await handleInquiry(req(valid()),()=>({accept:async()=>{throw Error('private')}}))).status,503)});

test('business website inquiries accept a bare website and retain campaign context with consent', () => {
  const inquiry = {
    ...valid(), icpId: 'business-websites', pagePath: '/bg/business-websites',
    offer: 'assessment', website: 'firma.bg', consent: 'measurement',
    attribution: { utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'website-first-bg' },
  };
  const result = validateInquiry(inquiry);
  assert.ok(result.ok);
  assert.equal(result.value.website, 'https://firma.bg');
  assert.equal(result.value.offer, 'assessment');
  assert.equal(result.value.attribution.utm_campaign, 'website-first-bg');
  assert.ok(!validateInquiry({ ...inquiry, website: 'https://name:password@firma.bg' }).ok);
  assert.ok(!validateInquiry({ ...inquiry, website: 'https:broken.bg' }).ok);
});

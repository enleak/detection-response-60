'use strict';
// Seeded, offline generators. Reserve IDs, field names and boundary cases used by
// the briefs. A shared input file must be identical across related challenges.
window.makeVariant = function makeVariant(filename, seed, originalText) {
  if (!Number.isInteger(seed) || seed < 1 || seed > 999999999) throw new RangeError('Invalid seed');
  let state = seed;
  for (const ch of filename) state = Math.imul(state ^ ch.charCodeAt(0), 16777619);
  function random() {
    let x = state = (state + 0x6D2B79F5) | 0;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  }
  const int = (lo, hi) => lo + Math.floor(random() * (hi - lo + 1));
  const pick = list => list[int(0, list.length - 1)];
  const many = (n, fn) => Array.from({length:n}, (_, i) => fn(i));
  const each = (n, fn) => { for (let i=0; i<n; i++) fn(i); };
  const shuffle = a => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = int(0,i);
      [a[i],a[j]] = [a[j],a[i]];
    }
    return a;
  };
  const users = shuffle(['jo.ellis','sora.k','mali.t','kiran.s','arun.cho','dev.park','nia.k','aya.d','leo.lin','ivo.w','luz.chen','ami.tan','ren.z','kai.ross','noa.s','lee.gray','ina.j','kit.y','max.r','jay.k','svc_reports','svc_sync','svc_proxy']);
  const base = int(10000,79999);
  const tag = (prefix, i) => prefix + '-' + (base+i);
  const host = i => ['edge','batch','web','vault','audit','db'][i%6]+'-'+(base+i);
  const prefixes = shuffle(['192.0.2.', '198.51.100.', '203.0.113.']);
  const ip = i => prefixes[i%3] + (1 + (base+Math.floor(i/3)) % 254);
  const epoch = Date.UTC(2026, int(0,11), int(1,27), int(6,11));
  const timestamp = (seconds, offset=0) => {
    const utc = new Date(epoch + (seconds + offset*3600)*1000).toISOString().slice(0,19);
    return utc + (offset ? (offset>0?'+':'-') + String(Math.abs(offset)).padStart(2,'0')+':00' : 'Z');
  };
  const checks = {};
  const check = (id,...lines) => { checks[id]=lines; };
  const text = data => ({text:data+'\n',checks});
  const json = data => text(JSON.stringify(data,null,2));
  const csv = (header,rows) => text([header, ...rows.map(r=>r.map(v=> /[",\n]/.test(v) ? '"'+String(v).replaceAll('"','""')+'"' : v).join(','))].join('\n'));
  const original = () => JSON.parse(originalText);
  switch(filename) {
    case 'logins.txt': {
      const names = users.slice(0,int(4,9));
      names.push(names[0].toUpperCase());
      const events=shuffle([...names,...many(int(10,38),()=>random()<.24?names[1]:pick(names))]);
      check(1,events.length+' sign-ins were received.',names.length+' distinct account names appear, including a case variation.','An empty shift has total zero.');
      return text(events.join('\n'));
    }
    case 'auth.json': {
      const n=int(23,40), repeat=int(2,6), shared=int(2,4);
      const events=many(n,i=>({
        id:tag('evt',i),user:users[i%8],ip:ip(i<2*shared?Math.floor(i/2):shared+i%8),
        success:i<2?false:i<5?true:random()<.77
      }));
      const delivered=shuffle([...events,...many(repeat,()=>pick(events))]);
      check(2,delivered.filter(r=>!r.success).length+' failed rows qualify.','Include repeated deliveries in this report.','Each output record keeps every field.');
      check(3,n+' events survive deduplication.',repeat+' repeated deliveries are removed.','Running cleanup again removes no events.');
      check(4,shared+' addresses are shared.','Each shared address has two distinct users.','Duplicating the feed does not change this report.');
      check(5,'The top two are distinct accounts with positive failure counts.','Use the raw feed, including replays.','With a large limit, counts sum to the number of failed rows.');
      check(6,'A missing address returns an empty list.','Repeated queries produce the same result.','Explain the cost of ordering results.');
      return json(delivered);
    }
    case 'events.csv': {
      const good=int(21,36), rejected=int(5,11);
      const rows=many(good+rejected,i=>{
        const row=[tag('evt',i),' '+pick(users)+' ',pick([' Login ','READ','logout',' View ']),i%6===0?'proxy, west':pick(['desktop','mobile','vpn','console'])];
        if(i>=good) switch((i-good)%5){
          case 0:row.pop();break;
          case 1:row.push('extra');break;
          case 2:row[1]=' ';row[2]='';break;
          case 3:row[3]='';break;
          case 4:row[0]='';break;
        }
        return row;
      });
      check(7,good+' accepted rows and '+rejected+' rejected rows.','A short record does not interrupt processing.','Two defects count as one rejected row.');
      check(8,'Reopening the JSON yields '+good+' records.','A source containing a comma stays intact.','The action column is lowercase.');
      check(11,'The initial round trip has zero mismatches.','Changing one field changes one record.','Dropping the last row is detected.');
      return csv('id,user,action,source',shuffle(rows));
    }
    case 'raw.jsonl': {
      const valid=int(19,32),bad=int(4,9);
      const lines=many(valid+bad,i=>{
        const row={id:tag('log',i),actor:{name:pick(users)},count:i===0?0:int(1,500)};
        if(i>=valid) switch((i-valid)%4){
          case 0:row.actor=null;break;
          case 1:row.count=false;break;
          case 2:row.actor.name='  ';break;
          case 3:row.count=-1;break;
        }
        return JSON.stringify(row);
      });
      lines.push('[]','null','{"id":"truncated","actor":');
      check(9,(valid+bad)+' objects survive parsing.','A broken line is distinct from a valid non-object line.');
      check(10,valid+' objects meet the field contract.','The integer zero is retained.','Boolean counts and null actors are rejected.');
      return text(shuffle(lines).join('\n'));
    }
    case 'timeline.csv':
    case 'shift.csv': {
      const mock=filename==='shift.csv';
      const events=[];
      const emit=(second,u,result)=>events.push([tag('evt',events.length),timestamp(second,pick([0,0,-4,1,2])),users[u],result]);
      if(mock){
        const start=180*int(1,10);
        for(const s of [-42,-10,12,39]) emit(start+s,0,'fail');
        for(const s of [-30,0,90,150]) emit(start+s,1,'fail');
        each(int(9,24),()=>emit(start+int(-90,170),int(0,1),'ok'));
        check(41,'Exactly one account alerts in the rolling window.','Neither account reaches the fixed threshold.','One pair of failures is exactly 180 seconds apart.');
      }else{
        const bursts=int(3,8);
        each(bursts,i=>{
          const mark=600+i*900,usr=i%3;
          for(const delta of [-45,-15,0,20,300]) emit(mark+delta,usr,'fail');
          emit(mark-10,usr,'ok');
        });
        each(int(80,145),i=>emit(int(0,bursts*900),int(0,6),'ok'));
        check(12,events.length+' events appear once each.','Ascending UTC order can differ from text order.');
        check(13,'The bucket counts sum to '+bursts*5+' failures.','Events on the boundary start a new bucket.');
        check(14,'There are '+bursts*2+' triggering failures.','Intervening successes leave the window intact.','Failures exactly five minutes apart cannot share a window.');
        check(15,bursts+' fresh threshold crossings remain.','The fourth failure in a burst does not trigger another ticket.');
        check(16,'All five cases run from one command.','Including the left boundary breaks at least one test.');
      }
      return csv('id,time,user,result',shuffle(events));
    }
    case 'lookups.json':
    case 'batch.json': {
      const mock=filename==='batch.json',ips=[],responses={};
      const ok=score=>({status:200,body:JSON.stringify({region:pick(['eu-west','ap-south','us-east']),score})});
      const n=int(16,35);
      each(n,i=>{
        const a=ip(i);
        ips.push(a);
        if(i===0)responses[a]=[ok(0)];
        else if(i===1)responses[a]=[{status:403,body:'{}'}];
        else if(i===2)responses[a]=[{status:200,body:'{"region":'}];
        else if(i===3)responses[a]=[{status:200,body:mock?'{"region":"eu","score":false}':'{"score":4}'}];
        else if(i===4)responses[a]=[{error:'timeout'},ok(4)];
        else if(i===5)responses[a]=[{status:mock?503:429,body:'{}'},ok(8)];
        else if(i===6)responses[a]=many(mock?2:3,()=>({error:'timeout'}));
        else responses[a]=[ok(int(1,10))];
      });
      ips.push(ip(0),pick(['unknown','192.0.2.900','unavailable']),ip(7));
      if(mock)check(42,ips.length+' report lines appear in input order.','Zero is a valid score.','Retries count as calls. Cache hits do not.');
      else{
        check(17,n+' distinct valid addresses survive.','Exactly one malformed token is rejected.');
        check(18,'Each of the five outcome labels occurs.','The zero score remains zero.','The denied response is an HTTP error.');
        check(19,'Simulate '+(n+4)+' calls in total.','Two repeated successful addresses use the cache.','The timeout-only sequence exhausts three attempts.');
      }
      return json({ips:shuffle(ips),responses});
    }
    case 'pages.json':{
      const n=int(4,9),pages={},cursor=i=>tag('cursor',i);
      let id=0;
      each(n,i=>{
        const items=many(int(3,8),()=>({id:tag('alert',id++)}));
        if(i) items.unshift(pages[cursor(i-1)].items.at(-1));
        pages[cursor(i)]={items,next:i===n-1?null:cursor(i+1)};
      });
      check(20,'The source survives query decoding.','No token appears in the output.','Without a token, no preview is printed.');
      check(21,id+' distinct alerts appear across '+n+' pages.','Redirecting the last cursor to the first exposes a loop.','A missing page preserves earlier IDs.');
      return json({start:cursor(0),pages,query:{state:'open',source:pick(['identity gateway','web proxy','east + west','vpn access'])}});
    }
    case 'findings.json':
    case 'scan.json':{
      const mock=filename==='scan.json';
      const hosts=many(int(12,26),host);
      const issues=many(int(18,33),i=>tag('F',i));
      const inventory=hosts.slice(1).map(h=>({host:h,team:pick(['platform','directory','billing','data'])}));
      inventory.push({host:host(80),team:'ops'});
      const watch=issues.slice(0,6);
      const good=int(150,295),bad=int(12,30);
      const findings=many(good+bad,i=>{
        const name=i===hosts.length?hosts[0]:i<hosts.length?hosts[i]:pick(hosts);
        const code=i===0||i===hosts.length?issues[0]:pick(issues);
        const row={host:i%3===0?' '+name.toUpperCase()+' ':name,score:i===0?0:i%5===0?' '+int(1,10)+' ':int(0,100)/10,issues:i%4===0?[code,pick(issues)]:[code]};
        if(i>=good)switch((i-good)%6){
          case 0:row.host=' ';break;
          case 1:row.host=null;break;
          case 2:row.issues=[];break;
          case 3:row.score=null;break;
          case 4:row.score=12;break;
          case 5:row.score='unknown';break;
        }
        return row;
      });
      const rows=shuffle(findings).map((fields,i)=>({row:i+1,...fields}));
      if(mock)check(40,good+' input records qualify.',hosts.length+' distinct hosts appear in the report.','Explain the time and memory cost of deduplication.');
      else{
        check(22,'The table has '+rows.length+' rows and four columns.','A blank hostname is distinct from a null hostname.','A score of zero is present data.');
        check(23,good+' accepted and '+bad+' rejected rows.','Every original row number appears exactly once.','Accepted scores are numeric.');
        check(24,hosts.length+' distinct hosts survive.','No host and issue pair repeats.','No score drops when the same pair has several observations.');
        check(25,'Exactly one observed host is missing from inventory.','At least one watched issue belongs to that host.','The join does not change the row count.');
        check(26,hosts.length+' hosts appear in the CSV.','The sum of the issue counts equals the number of distinct pairs.','No index column is exported.');
      }
      return json({findings:rows,inventory,watch});
    }
    case 'audit.csv': {
      const rows=[];
      const accounts=int(10,18),n=int(130,220);
      const emit=(minute,u,d,result)=>rows.push([tag('audit',rows.length),minute,users[u],host(d),result]);
      emit(1,0,0,'fail');emit(2,0,1,'fail');emit(5,0,1,'ok');
      emit(5,1,1,'ok');emit(7,1,0,'ok');
      each(accounts-2,i=>emit(0,i+2,i+2,'ok'));
      each(n,()=>emit(int(10,460),int(2,accounts-1),int(0,accounts-1),random()<.18?'fail':'ok'));
      emit(479,0,2,'fail');
      check(27,rows.length+' records load.','Failed records are ordered by minute then ID.','Duplicate event IDs cannot be inserted.');
      check(28,accounts+' accounts appear.','At least one account has only successful logins.','Ranks use the unrounded percentages.');
      check(29,'At least two devices are shared.','The two users differ in every pair.','Duplicating a visit with a fresh ID produces no new pairs.');
      check(30,'At least one failure has no recovery.','Two earlier failures share a recovery event.','Every measured delay is positive.');
      return csv('id,minute,user,device,result',shuffle(rows));
    }
    case 'cases.json':{
      const cases=[];
      const groups=int(12,22);
      let rejected=0;
      each(groups,i=>{
        const id=tag('case',i);
        const [a,b]=shuffle(['day','night']);
        const push=(queue,action)=>cases.push({queue,action,id});
        push(a,'open');push(b,'open');
        if(!i||random()<.22){push(a,'open');rejected++;}
        if(i%2===0){
          push(a,'close');
          if(!i||random()<.24){push(a,'close');rejected++;}
          push(a,'open');
        }
        if(i>0 && random()<.75)push(b,'close');
        if(i>0 && random()<.3)push(a,'close');
      });
      check(31,rejected+' actions are rejected.','At least one ID stays active in both queues.','The order inside each queue matters.');
      check(32,'At least one test catches shared state.','Opening an ID after closing it succeeds.','No temporary defect remains in the final diff.');
      check(33,'The default report includes both queues.','Each queue has its own rejection total.','No partial report appears for invalid input.');
      return json(cases);
    }
    case 'collector.txt':{
      const good=int(80,165),bad=int(6,19),other=int(6,15);
      const kinds=shuffle([...many(good,()=>-1),...many(bad,i=>i%3),...many(other,()=>3)]);
      const lines=kinds.map((kind,i)=>{
        const time=timestamp(i*4);
        if(kind===3)return time+' sync jobs='+int(1,40);
        const parts=['user='+(kind===0?'':pick(users)),'result='+pick(['ok','ok','ok','fail'])];
        if(kind!==1)parts.push('ip='+ip(int(0,18)));
        if(kind===2)parts.push('user='+pick(users));
        if(random()<.5)parts.push('device='+host(int(0,9)));
        return time+' auth '+shuffle(parts).join(' ');
      });
      check(34,good+' authentication messages are usable.',other+' lines belong to another message type.','Changing token order never changes the decision.');
      return text(lines.join('\n'));
    }
    case 'coverage.csv':{
      const missing=int(1,3),quiet=int(1,3),bad=int(1,3);
      const intervals=shuffle(['identity','endpoint'].flatMap(name=>many(6,i=>[name,5*i])));
      const rows=intervals.slice(missing).map(([name,minute],i)=>{
        const events=10*int(2,65);
        if(i<quiet)return [name,minute,0,0];
        if(i<quiet+bad)return [name,minute,events,events/10+int(1,10)];
        return [name,minute,events,i===quiet+bad?events/10:int(0,events/10)];
      });
      check(35,'The report has 12 rows, including '+missing+' missing observations.',quiet+' intervals are quiet and '+bad+' are degraded.','A measured 10% remains healthy.');
      return csv('source,minute,events,missing_user',rows);
    }
    case 'replay.json':{
      const source=original();
      const extra=int(95,180);
      each(extra,i=>{
        const [action,role]=pick([['grant','reader'],['grant','reader'],['grant','admin'],['revoke','admin']]);
        const approved=random()<.83,managed=random()<.73;
        source.events.push({id:tag('grant',i),action,role,approved,managed,incident:random()<(approved ? .04 : .31)});
      });
      shuffle(source.events);
      check(36,'Two rule definitions are invalid.','A legal combination has no hits.','Changing record order does not change the matching ID sets.');
      check(37,'Score both versions on the same '+source.events.length+' events.','The narrower version loses at least one confirmed incident.','For each version, true positives plus false negatives equals all incidents.');
      check(38,'The baseline passes all four policy examples.','The proposed rule fails on an approved grant.','The suite runs from a clean checkout.');
      return json(source);
    }
    case 'shift.json':{
      const sessions=[],activity=[],changes=[];
      const n=int(16,30),target=int(3,n-1);
      const add=(list,prefix,session,minute,action)=>{
        const id=tag(prefix,list.length);
        list.push({id,session,minute,action});
        return id;
      };
      const time=m=>'14:'+String(m).padStart(2,'0');
      let alert;
      const additional=int(1,4),orphans=int(1,4);
      each(n,i=>{
        const s=tag('session',i);
        sessions.push({id:s,minute:time(i===target?3:int(0,7)),user:users[i%3],device:host(i%8),ip:ip(i%3)});
        if(i===target){
          add(changes,'chg',s,time(9),'grant reader');
          each(additional,j=>add(activity,'view',s,time(10+j),'open report'));
          alert={event:add(activity,'act',s,time(16),'export report'),reason:'Unexpected export',as_of:time(22)};
          add(activity,'act',s,time(19),'sign out');
          add(changes,'chg',s,time(25),'expire grant');
        } else {
          each(int(3,8),()=>add(activity,'act',s,time(int(8,21)),pick(['open report','view dashboard','export report'])));
          if(i%3===0)add(changes,'chg',s,time(7),'grant editor');
        }
      });
      each(orphans,i=>add(activity,'act',tag('session',n+i),time(20),'export report'));
      check(39,(4+additional)+' timeline rows fall inside the review period.',orphans+' activity records lack matching sessions.','Exclude changes after the review cutoff.');
      return json({alert,sessions:shuffle(sessions),activity:shuffle(activity),changes:shuffle(changes)});
    }
    case 'session-trail.json':{
      const source=original();
      const n=int(35,72),orphans=int(1,4);
      const shared=ip(0);
      source.identity[0].ip=source.identity[1].ip=shared;
      const depth=int(1,4);
      source.endpoint.find(e=>e.id==='e1').parent_pid=101;
      each(depth,i=>source.endpoint.push({id:tag('proc',i),minute:0,device:'d2',pid:101+i,parent_pid:i===depth-1?null:102+i,image:pick(['broker','session','launcher','login'])}));
      each(n,i=>{
        const device=host(i),session=tag('sess',i),minute=int(1,360);
        source.identity.push({id:tag('sign',i),session,minute,user:pick(users),device,ip:ip(i%15)});
        source.endpoint.push({id:tag('app',i),minute:minute+1,device,pid:12,parent_pid:null,image:pick(['viewer','browser','report'])});
        each(int(2,5),j=>source.cloud.push({id:tag('op',source.cloud.length),minute:minute+1+j,session,action:pick(['view','export','sync']),pid:12}));
      });
      each(orphans,i=>source.cloud.push({id:tag('op',source.cloud.length),minute:400,session:tag('gap',i),action:'view',pid:12}));
      shuffle(source.identity);shuffle(source.endpoint);shuffle(source.cloud);
      check(43,source.cloud.length+' cloud actions survive the join.',(1+orphans)+' records have no matching sign-in.','A shared IP does not merge sessions.');
      check(44,'The selected chain contains '+(depth+3)+' processes.','PID 12 occurs on more than one device.','A cycle terminates without returning a partial chain.');
      check(45,'All four status labels occur.',(source.cloud.length-3-orphans)+' events have a valid link.','Exact start-time matches are allowed.');
      return json(source);
    }
    case 'exports.csv':{
      const rows=[];
      const add=(day,user,device,volume,job='manual')=>rows.push([tag('job',rows.length),day,user,device,volume,job]);
      const n=int(10,17),spikes=int(2,6),sparse=int(1,3);
      each(n,i=>{
        const user=users[i],device=host(i),middle=int(35,140);
        for(let day=1;day<4;day++){
          each(3,j=>add(day,user,device,middle+(j-1)*int(1,14)));
          add(day,user,host(80),int(1000,15000),'scheduled');
        }
        add(4,user,device,middle*int(1,6));
        add(4,user,host(100+i),i<spikes?middle*int(5,9):i===spikes?middle*4:int(2,middle*3));
        add(4,user,host(80),int(3000,8000),'scheduled');
      });
      each(sparse,i=>{
        add(2,users[n+i],host(140+i),int(10,40));
        add(4,users[n+i],host(145+i),int(900,1500));
      });
      add(4,users[n+sparse],host(200),int(10,400));
      check(46,(n+sparse)+' users have manual history.',sparse+' have insufficient history.','Scheduled jobs never affect the median.');
      check(47,spikes+' jobs qualify for review.',(sparse+1)+' jobs lack enough history.','Exactly one new-device job sits at four times the median.');
      check(48,(2*n+sparse+1)+' manual jobs appear on day 4.','The SQL and Python results agree on every ID.','Including the threshold produces one changed status.');
      return csv('id,day,user,device,rows,job',shuffle(rows));
    }
    case 'policy-bundle.json':{
      const source=original();
      const threshold=int(3,10)*100;
      source.rules[1].min_rows=threshold;
      source.events[3].rows=threshold;
      source.events[4].rows=threshold+int(1,250);
      source.events[7].rows=threshold+int(1,400);
      const invalid=int(1,5);
      each(invalid,i=>{
        const rule={id:tag('summary',i),version:1,owner:'audit',event:'view',min_rows:int(5,50),enabled:false};
        if(i%2)rule.version=-1;else rule.min_rows=0;
        source.rules.push(rule);
      });
      each(int(90,165),i=>source.events.push({id:tag('act',i),event:pick(['export','view']),rows:int(1,threshold*2),confirmed:random()<.16}));
      shuffle(source.rules);shuffle(source.events);
      check(49,(3+invalid)+' releases fail validation.','Disabled releases are still checked.','The two bulk versions are both valid.');
      check(50,'The new version adds no alerts.','At least one confirmed event loses coverage.','The exact threshold still matches.');
      check(51,'The supplied bulk change fails the release check.','An identical candidate passes.','A malformed threshold returns the input-error status.');
      return json(source);
    }
    case 'case-times.csv': {
      const invalid=int(3,9), pending=int(3,12), n=int(125,218);
      const rows=many(n,i=>{
        const high=random()<.36, start=int(3,390);
        const detected=start+int(1,high?12:27), contained=detected+int(3,45);
        const row=[tag('case',i),high?'high':'low',start,detected,contained,contained+int(5,42)];
        if(i<invalid)row[3]=start-int(1,3);
        else if(i<invalid+pending)row.splice(3,3,'','','');
        else if(i<invalid+pending+8)row.splice(4,2,'','');
        else if(i<invalid+pending+14)row[5]='';
        return row;
      });
      check(52,invalid+' cases have invalid ordering.',pending+' still await detection.','Eight detected cases still await containment.');
      return csv('case_id,priority,start,detected,contained,closed',shuffle(rows));
    }
    case 'visibility.json': {
      const source=original(), storage=random()<.5;
      source.coverage[3].last_test=storage?'pass':'fail';
      source.coverage[6].last_test=pick(['fail','unknown']);
      each(int(3,9),i=>{
        const rule=pick(source.coverage.slice(0,7));
        source.coverage.push({...rule,rule:tag(rule.rule,i),last_test:i===0?'unknown':pick(['fail','unknown'])});
      });
      shuffle(source.coverage);
      check(53,'Five distinct techniques are in scope.',(storage?3:2)+' have verified coverage.','A failed dependency on one rule does not cancel another rule’s coverage.');
      return json(source);
    }
    case 'incident.json': {
      const source=original(), records=source.records;
      records[0].minute=int(14,17);
      records[3].minute=int(7,12);
      records[3].detail=int(8,65)*100+' rows';
      records[9].minute=int(25,33);
      records.forEach((r,i)=>{
        r.user=r.user==='ori'?users[0]:users[1];
        r.id=tag('obs',i);
        r.session=tag('session',Number(r.session.slice(1)));
        r.device=host(Number(r.device.slice(1)));
      });
      source.opened_by=records[0].id;
      const verification=records.splice(-2);
      const views=int(1,5);
      each(views,i=>records.push({...records[0],id:tag('view',i),minute:i+1,type:'view',detail:pick(['report preview','weekly summary','audit history'])}));
      each(int(3,9),i=>records.push({...records[2],id:tag('access',i),minute:int(6,17),type:'view',detail:'report preview'}));
      shuffle(records);
      records.push(...verification);
      check(54,(4+views)+' records belong to the alerted session by minute 18.','Two other sessions need separate consideration.','No approval is visible yet.');
      check(55,'The proposed target stays the same.','Only the later snapshot contains approval.','Both broader actions affect unrelated activity.');
      check(56,'The hold occurs after approval.','Separate the two access checks.','Removing the final checks changes the confidence of the report.');
      return json(source);
    }
    case 'triage-review.json': {
      const source=original(), missing=int(1,4);
      each(int(3,8),i=>{
        const citation=tag('fact',i), user=users[i];
        const count=int(2,24);
        source.facts[citation]=user+' opened '+count+' reports during this shift';
        source.claims.push({id:tag('claim',i),citation,statement:user+' opened '+(count+int(0,1))+' reports during this shift'});
      });
      each(missing,i=>source.claims.push({id:tag('review',i),statement:users[i]+' requested access to the dashboard',citation:tag('request',i)}));
      const deferred=int(10,32), missed=int(3,15);
      const group=(n,truth,prediction)=>each(n,()=>source.cases.push({id:tag('case',source.cases.length),truth,prediction,minutes:int(2,17)}));
      group(int(80,140),'routine','routine');
      group(int(10,42),'urgent','urgent');
      group(int(5,19),'routine','urgent');
      group(missed,'urgent','routine');
      group(deferred-5,'routine','review');
      group(5,'urgent','review');
      shuffle(source.claims);shuffle(source.cases);
      check(57,'Report on all '+source.claims.length+' claims.',(1+missing)+' citations do not exist.','A valid citation may contradict the claim.');
      check(58,'The original policy defers '+(2+deferred)+' cases.',(1+missed)+' urgent cases were labeled routine.','Quantify the increase in review time under the stricter policy.');
      return json(source);
    }
    case 'action-queue.json': {
      const source=original(), ok=int(16,35), delayed=int(4,12), denied=int(2,9), down=int(2,6);
      const group=(n,replies)=>each(n,i=>{
        const index=source.deliveries.length, id=tag('req',index), hold=random()<.35;
        const row={id,case:tag('case',index),action:hold?'hold':'collect',target:tag('session',index),approver:hold?'lead':null};
        if(!replies){row.action='hold';row.approver=null;}
        else source.simulated_replies[id]=replies;
        source.deliveries.push(row);
        if(i%5===0)source.deliveries.push({...row});
      });
      group(ok,[200]);
      group(delayed,[503,200]);
      group(denied,[403]);
      group(down,[503,502,503]);
      group(int(4,11),null);
      shuffle(source.deliveries);
      check(59,'Preserve all '+source.deliveries.length+' deliveries in order.',(4+ok+delayed+denied+down)+' requests are ready.','Approval does not make an unsupported action valid.');
      check(60,'The first run consumes '+(6+ok+2*delayed+denied+3*down)+' simulated replies.',(1+ok+delayed)+' new IDs join the ledger.','The next run skips '+(2+ok+delayed)+' successful IDs.');
      return json(source);
    }
    default: throw new Error('Unknown dataset');
  }
};
